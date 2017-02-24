var path = require('path');

var webpack = require('webpack');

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
                loader: 'style!css!sass'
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

};

module.exports = config;
