import {tabCreator, setSpecCreator, setDocOptionsCreator, setMyDocsCreator, setOptionsIns, setAppointments, setReviews,setDiscounts} from './Actions.js'


export function  specDispatcher(store, optionsSpec) {
    store.dispatch(setSpecCreator(optionsSpec))
};

export function  docOptionsDispatcher(store, optionsDoctors) {
    console.log('options doctors in docOptionsDispatcher: ',optionsDoctors);
    store.dispatch(setDocOptionsCreator(optionsDoctors))
};

export function  myDocsDispatcher(store, doctors) {
    store.dispatch(setMyDocsCreator(doctors))
};

export function  insDispatcher(store, insuranceCompanies) {
    store.dispatch(setOptionsIns(insuranceCompanies))
};

export function  appointmentsDispatcher(store, appointments) {
    store.dispatch(setAppointments(appointments))
};

export function  reviewsDispatcher(store, reviews) {
    store.dispatch(setReviews(reviews))
};
export function  discountsDispatcher(store, discounts) {

    store.dispatch(setDiscounts(discounts))
};
