module.exports = {
    presets: ['module:@react-native/babel-preset'],

    plugins: [
        [
            'module-resolver',
            {
                root: ['./'],
                alias: {
                    '@assets': './src/assets', // Adjust if your assets folder is at './assets'
                    '@': './src',
                },
            },
        ],
        // Must stay last
        'react-native-worklets/plugin',
    ],
};
