const TARGET = "https://turboservices.onwavemaker.com/";

// The FlankerAPIs backend exposes the DB service directly at /services/flanker_db/...
// The UI calls it through the imported API names (FlankerAPI, FlankerDBAPI, flanker),
// either as an app service:   /services/<ApiName>/flanker_db/...
// or from a prefab variable:  /prefabs/<PrefabName>/<ApiName>/flanker_db/...
// Strip the prefab/API-name prefix so both land on /services/flanker_db/...
const API_NAMES = "(?:FlankerAPI|FlankerDBAPI|flanker)";

module.exports = {
    "/services": {
        target: TARGET,
        secure: true,
        changeOrigin: true,
        pathRewrite: { [`^/services/${API_NAMES}/`]: "/services/" }
    },
    "/prefabs": {
        target: TARGET,
        secure: true,
        changeOrigin: true,
        pathRewrite: { [`^/prefabs/[^/]+/${API_NAMES}/`]: "/services/" }
    },
    "/j_spring_security_check": {
        target: TARGET,
        secure: true,
        changeOrigin: true,
        cookiePathRewrite: "/",
        cookieDomainRewrite: "localhost"
    }
};
