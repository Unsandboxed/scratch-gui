export default async function ({ addon }) {
  const ScratchBlocks = await addon.tab.traps.getBlockly();
  const injectCurrent = () => {
    ScratchBlocks.WORKSPACE_SOUNDS_ENABLED = !addon.self.disabled;
    if (addon.self.disabled) return;
    const workspace = ScratchBlocks.getMainWorkspace();
    const pathToMedia = workspace.options.pathToMedia;
    ScratchBlocks.inject.loadSounds_(pathToMedia, workspace);
  };

  // Add sounds to the current workspace
  injectCurrent();

  // Add sounds to all future workspaces
  const originalInit = ScratchBlocks.init_;
  ScratchBlocks.init_ = function (...args) {
    const wksp = args[0];
    if (!addon.self.disabled) wksp.options.hasSounds = true;
    return originalInit.call(this, ...args);
  };

  addon.self.addEventListener("disabled", () => {
    ScratchBlocks.WORKSPACE_SOUNDS_ENABLED = false;
  });
  addon.self.addEventListener("reenabled", injectCurrent);
}
