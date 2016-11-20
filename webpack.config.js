var path = require('path');

var webpack = require('webpack');
var autoprefixer = require('autoprefixer');

var config = {
    entry: path.resolve(__dirname, 'js/src/clinic-admin.js'),
    output: {
        path: '/Users/alex/git/medpro/med/src/main/webapp/WEB-INF/resources/js/',
        filename: 'adminbundle.js'
    },
    module: {
        loaders: [{
            test: /\.js?$/,
            loader: 'babel',
            query: {
                presets: ['es2015', 'react', 'stage-0']
            },

            exclude: /node_modules/
        },
            {
                test: /\.scss$/,
                loader: 'style!css!postcss!sass'
            },
            {
                test: /\.svg$/,
                loader: 'file?name=/resources/[path][name].[ext]'
            },
            {
                test: /\.png$/,
                loader: 'file?name=/resources/[path][name].[ext]'
            }],
        plugins: [
            new webpack.optimize.UglifyJsPlugin({
                include: /\.min\.js$/, minimize: true
            })
        ]
    },
    postcss: [ autoprefixer({ browsers: ['last 2 versions'] }) ]
};

module.exports = config;
