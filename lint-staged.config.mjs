const staged = {
  '*.{js,jsx,cjs,mjs,ts,tsx}': [
    'eslint --fix --max-warnings=0 --no-warn-ignored',
    'prettier --write',
  ],
  '*.{css,json,md,yaml,yml}': 'prettier --write',
};

export default staged;
