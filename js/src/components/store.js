import {setOptReducer} from './reducers.js'
var createStore = require('redux').createStore;


const store = createStore(setOptReducer, window.__INITIAL_STATE__)

module.exports = store;