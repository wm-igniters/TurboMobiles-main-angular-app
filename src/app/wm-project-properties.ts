import { setWmProjectProperties } from '@wm/core';

const properties = {
    "preferredLanguage": "<TOBE_SET_BY_UI>",
    "dateFormat": "",
    "displayName": "TurboMobiles-main",
    "platformType": "WEB",
    "type": "APPLICATION",
    "version": "1.0.0",
    "homePage": "Home",
    "serviceDefSources": "STATIC",
    "defaultLanguage": "en",
    "preferBrowserLang": "true",
    "supportedLanguages": {
        "en": {
            "angular": "en",
            "fullCalendar": null,
            "moment": null
        }
    },
    "enableSkipToMainContent": "false",
    "timeFormat": "",
    "languageBundleSources": "STATIC",
    "allowedFileUploadExtensions": "doc, docx, xls, xlsx, csv, pdf, txt, image/*",
    "securityEnabled": true
}

setWmProjectProperties(properties);

export default () => {};
