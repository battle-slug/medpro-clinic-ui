export function mapStateToProps(state) {
    return {
        optionsReg: state.optionsReg,
        optionsSpec: state.optionsSpec,
        doctors: state.doctors,
        clinics: state.clinics,
        kids: state.kids,
        home: state.home,
        searchType: state.searchType,
        location: state.location,
        orderBy: state.orderBy,
        regionId: state.regionId,
        specialityId: state.specialityId,
        specialityName: state.specialityName,
        network: state.network,
        specName: state.specName,
        doctor: state.doctor,
        clinic: state.clinic,
        clindocs: state.clindocs,
        schedule: state.schedule,
        promos: state.promos
    };
};