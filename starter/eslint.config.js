import globals from "globals";

export default [
    {
        files: ["src/**/*.js"],
        languageOptions: {
            globals: {
                ...globals.browser,
            },
        },
        rules: {
            "no-unused-vars": "warn",
            "no-undef": "error",
            "no-console": "off",
            "semi": ["error", "always"],
            "quotes": ["error", "double"],
        },
    },
];
