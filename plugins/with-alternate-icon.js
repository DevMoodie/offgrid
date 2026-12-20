// Puts a second app icon in the iOS binary (option `icon`, a .icon folder), next to `ios.icon`. The App Store can only
// test icons the live build contains (docs/store/artwork/README.md). Nothing in the app switches to it.
const fs = require('fs');
const path = require('path');
const { IOSConfig, withDangerousMod, withXcodeProject } = require('expo/config-plugins');

module.exports = function withAlternateIcon(config, { icon }) {
  const file = path.basename(icon);
  config = withDangerousMod(config, [
    'ios',
    (config) => {
      const { projectRoot, platformProjectRoot, projectName } = config.modRequest;
      fs.cpSync(path.join(projectRoot, icon), path.join(platformProjectRoot, projectName, file), { recursive: true });
      return config;
    },
  ]);
  return withXcodeProject(config, (config) => {
    const project = config.modResults;
    const { projectName } = config.modRequest;
    if (!project.hasFile(`${projectName}/${file}`)) {
      IOSConfig.XcodeUtils.addResourceFileToGroup({ filepath: `${projectName}/${file}`, groupName: projectName, project, isBuildFile: true });
    }
    for (const { buildSettings } of Object.values(project.pbxXCBuildConfigurationSection())) {
      if (buildSettings?.ASSETCATALOG_COMPILER_APPICON_NAME) {
        buildSettings.ASSETCATALOG_COMPILER_ALTERNATE_APPICON_NAMES = path.basename(icon, '.icon');
      }
    }
    return config;
  });
};
