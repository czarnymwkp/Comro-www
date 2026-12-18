module.exports = {
  content: ['./app/**/*.{js,jsx}'],
  theme: { extend: {
    colors: {
      brand: { 50:'#FEF3EC',100:'#FDE3D2',200:'#FBC6A4',300:'#F8A26B',500:'#F47521',600:'#E8680F',700:'#C2550B',900:'#19232D' },
      ink: '#19232D', navy: { 700:'#243241', 800:'#1E2A36', 900:'#19232D' }, cream: '#F8F5F0',
    },
    fontFamily: { sans: ['"Inter Variable"','system-ui','sans-serif'], display: ['"Plus Jakarta Sans Variable"','"Inter Variable"','sans-serif'] },
  } },
};
