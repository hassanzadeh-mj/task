import { createTheme } from '@mantine/core';

export const theme = createTheme({
  primaryColor: 'blue',
  fontFamily: 'Arial, Helvetica, sans-serif',
  headings: {
    fontFamily: 'Arial, Helvetica, sans-serif',
  },
  components: {
    Card: {
      defaultProps: {
        shadow: 'sm',
        padding: 'md',
        radius: 'md',
        withBorder: true,
      },
    },
    Button: {
      defaultProps: {
        variant: 'filled',
      },
    },
  },
});
