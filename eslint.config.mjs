import {FlatCompat} from "@eslint/eslintrc";
const c=new FlatCompat({baseDirectory:import.meta.dirname});
const config=[{files:["**/*.{js,jsx}"]},...c.extends("next/core-web-vitals")];
export default config;
