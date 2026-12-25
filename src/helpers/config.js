
class ConfigService {
  constructor() {
    this.publicConfig = {
      API_BASE_URL: import.meta.env.VITE_APP_API_BASE_URL || "",
      BASE_URL: import.meta.env.VITE_APP_BASE_URL || "",
    };

    this.config = { ...this.publicConfig };
    this.loaded = false;
  }

  async loadConfig() {
    if (this.loaded) return this.config;

    try {
      const response = await fetch("/config.json", {
        cache: "no-cache",
      });

      if (!response.ok) {
        throw new Error("Failed to load config.json");
      }

      const runtimeConfig = await response.json();

      Object.entries(runtimeConfig).forEach(([key, value]) => {
        if (!this.isSensitiveKey(key)) {
          this.publicConfig[key] = value;
        }
      });

      this.config = { ...this.publicConfig };
    } catch (error) {
      console.error("Error loading config:", error);
    } finally {
      this.loaded = true;
    }

    if (import.meta.env.DEV) {
      window.__APP_CONFIG__ = this.config;
    }

    return this.config;
  }

  isSensitiveKey(key) {
    const sensitivePatterns = [
      "API_KEY",
      "SECRET",
      "PASSWORD",
      "TOKEN",
      "PRIVATE",
    ];

    return sensitivePatterns.some((pattern) =>
      key.toUpperCase().includes(pattern)
    );
  }

  get(key) {
    return this.config[key];
  }

  get apiBaseUrl() {
    return this.get("API_BASE_URL");
  }

  get baseUrl() {
    return this.get("BASE_URL");
  }
}

const configService = new ConfigService();

export default configService;
