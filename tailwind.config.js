/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './apps/frontend/src/**/*.{js,ts,jsx,tsx}',
    './apps/frontend/src/app/**/*.{js,ts,jsx,tsx}', // Next 13 app folder
    './node_modules/flowbite-react/**/*.js'          // Include Flowbite
  ],
  theme: {
    extend: {},
  },
  plugins: [require('flowbite/plugin')],
};

// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }

