module.exports = {
  devServer: (devServerConfig) => {
    devServerConfig.allowedHosts = "all"; // أو ["localhost"] إذا تحب
    return devServerConfig;
  },
};
