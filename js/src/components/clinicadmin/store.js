import {setTabReducer} from './reducers.js'
var createStore = require('redux').createStore;


const store = createStore(setTabReducer, window.__INITIAL_STATE__)

module.exports = store;
