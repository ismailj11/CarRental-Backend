import tsParser from "@typescript-eslint/parser";

function restrict(pattern) {
    return ["error", {
        patterns: [{ regex: pattern }]
    }];
}

export default [
    {
        ignores: ["src/DAL/Prisma/**"]
    },
    {
        files: ["src/**/*.ts"],
        languageOptions: {
            parser: tsParser
        }
    },
    {
        files: ["src/Routes/**/*.ts"],
        rules: {
            "no-restricted-imports": restrict("(^|/)(DAL|BLL)(/|$)")
        }
    },
    {
        files: ["src/Controllers/**/*.ts"],
        rules: {
            "no-restricted-imports": restrict("(^|/)(DAL|Routes)(/|$)")
        }
    },
    {
        files: ["src/BLL/**/*.ts"],
        rules: {
            "no-restricted-imports": restrict("(^|/)(Controllers|Routes)(/|$)")
        }
    },
    {
        files: ["src/DAL/**/*.ts"],
        rules: {
            "no-restricted-imports": restrict("(^|/)(BLL|Controllers|Routes)(/|$)")
        }
    },
    {
        files: ["src/server.ts"],
        rules: {
            "no-restricted-imports": restrict("(^|/)(DAL|BLL|Controllers)(/|$)")
        }
    }
];