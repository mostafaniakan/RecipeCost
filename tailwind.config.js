export default {
  content: [
    /*'./partials/!**!/!*.php',
    './theme/!**!/!*.php',
    './templates/!**!/!*.php',
    '**!/!*.php',*/
    '**/*.html'
  ],
  theme: {
    extend: {
      colors: {
        mef:{
          'black': '#0f033f',
          'blue-light': '#6acff6',
          'blue': '#27a9e1',
          'blue-dark': '#1b75bb'
        },
        ecosystems:{
          'enterprise' : '#8cc63e',
          'connectivity': '#1b75bb',
          'personal' : '#0f033f',
          'mobile-content': '#2a388f',
          'payment': '#f7931d',
          'iot': '#ed2a7b'
        },
        system:{
          success:{
            700: '#406F1B',
            500: '#6AB530',
            300: '#E6FFD2'
          },
          error:{
            700: '#752522',
            500: '#CB3A31',
            300: '#F9E3E2'
          }
        },
        'black-60': 'rgba(0, 0, 0, 0.6)',
      },
      fontSize: theme => ({
        'xs': ['0.75rem', theme('lineHeight.normal')], // 12
        '6xl': ['4rem', theme('lineHeight.light')],     // 64
      }),
      fontFamily: {
        'montserrat': '"Montserrat", sans-serif'
      },
      container: {
        center: true,
        padding: {
          DEFAULT: '1rem',
          sm: '2rem'
        }
      }
    }
  }
}
