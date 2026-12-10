const config = {
    "env": {
        "browser": true,
        "es2022": true
    },
    "extends": [
        "eslint:recommended"
    ],
    "parserOptions": {
        "ecmaVersion": 2022,
        "sourceType": "module"
    },
    "plugins": [],
    "globals": {
        "App": "readonly",
        "Page": "readonly",
        "Partial": "readonly",
        "Prefab": "readonly",
        "$": "readonly",
        "_": "readonly",
        "d3": "readonly",
        "nv": "readonly",
        "moment": "readonly"
    },
    "rules": {
        "no-unused-vars": [
            "warn",
            {
                "args": "none",
                "varsIgnorePattern": "^WM_CUSTOM_FORMATTERS$"
            }
        ],
        "no-undef": [
            "warn"
        ],
        "no-debugger": [
            "warn"
        ],
        "linebreak-style": [
            0
        ],
        "semi": [
            "warn",
            "always"
        ]
    },
    "overrides": []
};

module.exports = config;