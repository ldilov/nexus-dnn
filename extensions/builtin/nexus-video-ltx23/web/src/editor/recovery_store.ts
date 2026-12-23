import { type Recovery, decodeRecovery, encodeRecovery } from "./session";
import { randomId } from "./random_id";

const RECORD_PREFIX = "ltx-editor-draft-v2";
const LEGACY_PREFIX = "ltx-editor-draft-v1";
const SLOT_PREFIX = "ltx-editor-tab-v1";
const RETENTION_MS = 30 * 24 * 60 * 60 * 1000;

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem" | "key" | "length">;
type StoredRecord = { owner: string; savedAt: number; recovery: Recovery | null };

function decodeRecord(raw: string): StoredRecord {
  const [owner = "", savedAt = "0", ...content] = raw.split("\n");
  return { owner, savedAt: Number(savedAt) || 0, recovery: decodeRecovery(content.join("\n")) };
}
/**
 * Keeps one recovery record per browser tab and deployment, so tabs cannot
 * overwrite each other's draft. The tab's slot survives a refresh; a new tab
 * adopts the most recent record.
 */
export class RecoveryStore {
  private readonly owner: string;
  private slot: string | null;
  private inheritedOwner: string | null = null;

  constructor(
    private readonly scope: string,
    private readonly local: StorageLike,
    private readonly session: StorageLike,
    private readonly newId: () => string,
    private readonly now: () => number = Date.now,
  ) {
    this.owner = newId();
    this.slot = session.getItem(`${SLOT_PREFIX}:${scope}`);
  }

  load(): Recovery | null {
    this.dropExpired();
    let raw: string | null = null;
    if (this.slot) raw = this.local.getItem(this.recordKey(this.slot));
    if (raw) {
      const record = decodeRecord(raw);
      this.inheritedOwner = record.owner;
      return record.recovery;
    }
    return this.adoptLatest();
  }

  write(recovery: Recovery): void {
    const slot = this.ownSlot();
    const { project, draft, dirty, createKey } = recovery;
    const content = encodeRecovery(project, draft, dirty, createKey);
    this.local.setItem(this.recordKey(slot), `${this.owner}\n${this.now()}\n${content}`);
  }

  private recordKey(slot: string): string {
    return `${RECORD_PREFIX}:${this.scope}:${slot}`;
  }

  /** A duplicated tab copies the slot, so a foreign owner means: move away. */
  private ownSlot(): string {
    const slot = this.slot ?? this.claimSlot();
    const raw = this.local.getItem(this.recordKey(slot));
    if (!raw) return slot;
    const owner = raw.slice(0, raw.indexOf("\n"));
    if (owner === this.owner || owner === this.inheritedOwner) return slot;
    return this.claimSlot();
  }

  private claimSlot(): string {
    const slot = this.newId();
    this.slot = slot;
    this.session.setItem(`${SLOT_PREFIX}:${this.scope}`, slot);
    return slot;
  }

  private recordKeys(): string[] {
    const prefix = this.recordKey("");
    const keys: string[] = [];
    for (let index = 0; index < this.local.length; index++) {
      const key = this.local.key(index);
      if (key?.startsWith(prefix)) keys.push(key);
    }
    return keys;
  }

  private adoptLatest(): Recovery | null {
    let latest: { key: string; savedAt: number; recovery: Recovery } | null = null;
    for (const key of this.recordKeys()) {
      const { savedAt, recovery } = decodeRecord(this.local.getItem(key) ?? "");
      if (recovery && (!latest || savedAt > latest.savedAt)) latest = { key, savedAt, recovery };
    }
    const legacyKey = `${LEGACY_PREFIX}:${this.scope}`;
    const recovery = latest?.recovery ?? decodeRecovery(this.local.getItem(legacyKey));
    if (!recovery) return null;
    this.write(recovery);
    this.local.removeItem(latest?.key ?? legacyKey);
    return recovery;
  }

  private dropExpired(): void {
    for (const key of this.recordKeys()) {
      const { savedAt } = decodeRecord(this.local.getItem(key) ?? "");
      if (this.now() - savedAt > RETENTION_MS) this.local.removeItem(key);
    }
  }
}
export function browserRecoveryStore(scope: string): RecoveryStore | null {
  try {
    return new RecoveryStore(scope, localStorage, sessionStorage, randomId);
  } catch {
    return null;
  }
}
