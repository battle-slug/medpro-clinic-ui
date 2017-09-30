var path = require('path');

var webpack = require('webpack');
var WebpackStrip = require('strip-loader');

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
            // Comment this module if you need console.logs.
            {
                test: /\.js$/,
                loader: WebpackStrip.loader('debug', 'console.log')
            },
            // end of what you need to comment to see console.logs.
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
                include: /\.min\.js$/, minimize: true,
                comments: false, // remove comments
                compress: {
                    unused: true,
                    dead_code: true, // big one--strip code that will never execute
                    warnings: false, // good for prod apps so users can't peek behind curtain
                    drop_debugger: true,
                    conditionals: true,
                    evaluate: true,
                    drop_console: true, // strips console statements
                    sequences: true,
                    booleans: true,
                    screw_ie8: true
                }
            }),
            new webpack.optimize.DedupePlugin(),
            new webpack.DefinePlugin({
                'process.env': {
                    'NODE_ENV': JSON.stringify('production')
                }
            }),
            new webpack.optimize.AggressiveMergingPlugin(),

            //https://github.com/moment/moment/issues/1435#issuecomment-249773545
            new webpack.ContextReplacementPlugin(/^\.\/locale$/, context => {
                if (!/\/moment\//.test(context.context)) { return }
                // context needs to be modified in place
                Object.assign(context, {
                    // include only CJK
                    regExp: /^\.\/(pt|en)/,
                    // point to the locale data folder relative to moment's src/lib/locale
                    request: '../../locale'
                })
            })
        ]
    }
};

module.exports = config;
