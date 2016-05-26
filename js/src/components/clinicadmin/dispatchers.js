import {tabCreator, setSpecCreator, setDocOptionsCreator, setMyDocsCreator} from './actions.js'
import setTabReducer from './reducers.js'

export function  specDispatcher(store, optionsSpec) {
    store.dispatch(setSpecCreator(optionsSpec))
};

export function  docOptionsDispatcher(store, optionsDoctors) {
    store.dispatch(setDocOptionsCreator(optionsDoctors))
};

export function  myDocsDispatcher(store, doctors) {
    store.dispatch(setMyDocsCreator(doctors))
};
