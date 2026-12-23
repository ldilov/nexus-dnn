import importlib.util
import json
import os
import pathlib
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

ROOT = pathlib.Path(__file__).resolve().parents[1]
spec = importlib.util.spec_from_file_location("caption_setup", ROOT / "setup_runtime.py")
setup = importlib.util.module_from_spec(spec)
spec.loader.exec_module(setup)


class SetupTests(unittest.TestCase):
    def test_subprocess_environment_overrides_config_without_mutating_parent(self):
        inherited = {
            "VIRTUAL_ENV": "generation-runtime",
            "PYTHONPATH": "generation-packages",
            "PYTHONHOME": "generation-python",
            "PIP_TARGET": "generation-target",
            "PIP_PREFIX": "generation-prefix",
            "PIP_USER": "1",
            "PIP_CONFIG_FILE": "hostile-pip.ini",
            "CAPTION_TEST_KEEP": "kept",
        }
        with patch.dict(os.environ, inherited), patch.object(setup.subprocess, "run") as execute:
            setup.run(["python", "-I", "-m", "pip", "--isolated", "config", "list"])
            child = execute.call_args.kwargs["env"]
            self.assertEqual(child["PIP_CONFIG_FILE"], os.devnull)
            self.assertEqual(child["CAPTION_TEST_KEEP"], "kept")
            for name in inherited.keys() - {"PIP_CONFIG_FILE", "CAPTION_TEST_KEEP"}:
                self.assertNotIn(name, child)
            for name, value in inherited.items():
                self.assertEqual(os.environ[name], value)

    @unittest.skipUnless(importlib.util.find_spec("pip"), "pip is required for config isolation verification")
    def test_real_isolated_pip_skips_global_and_site_configuration(self):
        script = """
import os
import sys
from pip._internal import configuration

assert os.environ["PIP_CONFIG_FILE"] == os.devnull
configuration.get_configuration_files = lambda: {
    configuration.kinds.GLOBAL: [sys.argv[1]],
    configuration.kinds.USER: [],
    configuration.kinds.SITE: [sys.argv[1]],
}
isolated = configuration.Configuration(isolated=True)
isolated.load()
assert not tuple(isolated.items())
os.environ.pop("PIP_CONFIG_FILE")
baseline = configuration.Configuration(isolated=True)
baseline.load()
assert baseline.get_value("global.extra-index-url") == "https://unexpected.invalid/simple"
"""
        with tempfile.TemporaryDirectory() as directory:
            fixture = pathlib.Path(directory) / "pip.ini"
            fixture.write_text("[global]\nextra-index-url = https://unexpected.invalid/simple\n", encoding="utf-8")
            command = [sys.executable, "-I", "-c", script, str(fixture)]
            with patch.dict(os.environ, {"PIP_CONFIG_FILE": str(fixture)}), patch.object(setup.subprocess, "run") as execute:
                setup.run(command)
                child = execute.call_args.kwargs["env"]
            subprocess.run(command, check=True, env=child, timeout=10, capture_output=True, text=True)

    def test_isolated_paths_and_pinned_dependencies(self):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory) / "editor" / "captions"
            calls = []
            with patch.object(setup, "create_venv", side_effect=lambda path: calls.append(path)), patch.object(setup, "run", side_effect=lambda args: calls.append(args)), patch.object(setup, "download_models", side_effect=lambda path: path.mkdir(parents=True)):
                setup.install(root)
            self.assertEqual(calls[0], root / "venv")
            command = calls[1]
            self.assertIn("--require-hashes", command)
            self.assertIn("--only-binary=:all:", command)
            self.assertIn("--force-reinstall", command)
            self.assertEqual(pathlib.Path(command[0]), setup.venv_python(root / "venv"))
            marker = json.loads((root / "ready.json").read_text())
            self.assertEqual(marker["model_revision"], setup.MODEL_REVISION)
            self.assertEqual(marker["package_lock_sha256"], setup.lock_digest())

    def test_failed_install_never_publishes_ready(self):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            with patch.object(setup, "create_venv", side_effect=RuntimeError("fixture failure")):
                with self.assertRaisesRegex(RuntimeError, "fixture failure"):
                    setup.install(root)
            self.assertFalse((root / "ready.json").exists())

    def test_model_download_rejects_mismatched_content_and_removes_partial(self):
        import io
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            with patch.object(setup.urllib.request, "urlopen", return_value=io.BytesIO(b"bad download")):
                with self.assertRaisesRegex(ValueError, "integrity"):
                    setup.download_file("model.bin", root, "0" * 64)
            self.assertFalse((root / "model.bin").exists())
            self.assertFalse((root / "model.bin.part").exists())

    def test_repair_removes_stale_ready_before_mutating_environment(self):
        with tempfile.TemporaryDirectory() as directory:
            root = pathlib.Path(directory)
            (root / "ready.json").write_text("{}")
            with patch.object(setup, "create_venv", side_effect=RuntimeError("interrupted")):
                with self.assertRaises(RuntimeError):
                    setup.install(root)
            self.assertFalse((root / "ready.json").exists())


if __name__ == "__main__":
    unittest.main()
