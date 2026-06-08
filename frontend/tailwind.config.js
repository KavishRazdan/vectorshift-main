/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter Tight', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      boxShadow: {
        node:         '0 1px 2px rgba(0,0,0,0.04), 0 3px 10px rgba(0,0,0,0.04)',
        'node-hover': '0 2px 6px rgba(0,0,0,0.06), 0 6px 20px rgba(0,0,0,0.06)',
        focus:        '0 0 0 3px rgba(80,70,229,0.1)',
        btn:          '0 1px 4px rgba(0,0,0,0.18), 0 3px 10px rgba(0,0,0,0.12)',
      },
      colors: {
        net: {
          bg:       '#faf8ed',   /* warm cream canvas                  */
          surface:  '#fdfcf8',   /* cards / toolbar / footer           */
          border:   '#d4d1ca',   /* warm gray border                   */
          accent:   '#5046E5',   /* indigo – focus / selected / chips  */
          'accent-h':'#3D35C7',  /* accent hover                       */
          text:     '#1e1b16',   /* warm near-black                    */
          muted:    '#57504a',   /* warm medium gray-brown             */
          dim:      '#9c968e',   /* warm light gray-brown              */
        },
      },
    },
  },
  plugins: [],
};

