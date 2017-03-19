var React = require('react');
var Link = require('react-router').Link;

function formQuery(queryParams, page) {
    // console.log('formQuery', queryParams, page);
    var queryParamsCopy = JSON.parse(JSON.stringify(queryParams));
    queryParamsCopy.page = page;
    return queryParamsCopy;
}

function Pagination(pathname, currentPage, maxPage, queryParams) {
    var pages = [];

    function page(pageText, pageClassName, pageValue, current, url) {
        this.pageText = pageText;
        this.pageClassName = pageClassName;
        this.pageValue = pageValue;
        this.url = url;
        this.current = current;
    }
    // console.log('pagination: ', pathname, currentPage, maxPage, queryParams);
    if (maxPage > 1) {

        if (currentPage > 1) {
            pages.push(new page("Página anterior",
                "page-nav__switch-page page-nav__switch-page--prev", currentPage - 1, false, {
                    to: pathname, query: formQuery(queryParams, currentPage - 1)
                }));
        }

        if (1 != currentPage) {
            pages.push(new page(1, "page-nav__item", 1, false, {
                to: pathname, query: formQuery(queryParams, 1)
            }));
            if (currentPage > 4) {
                pages.push(new page('...', "page-nav__item page-nav__item--skip", '...', true));
            }
        }
        else if (1 == currentPage) {
            pages.push(new page(1, "page-nav__item page-nav__item--active", 1, true));
        }

        for (var i = currentPage - 2; i < currentPage + 3 && i < maxPage; i++) {
            if (i > 1 && i < maxPage && i != currentPage) {
                pages.push(new page(i, "page-nav__item", i, false, {
                    to: pathname, query: formQuery(queryParams, i)
                }));
            }
            else if (i > 1 && i == currentPage) {
                pages.push(new page(i, "page-nav__item page-nav__item--active", i, true));
            }
        }

        if (currentPage < maxPage) {
            if (maxPage-currentPage>3) {
                pages.push(new page('...', "page-nav__item page-nav__item--skip", '...next', true));
            }
            pages.push(new page(maxPage, "page-nav__item", maxPage, false, {
                to: pathname, query: formQuery(queryParams, maxPage)
            }));
            pages.push(new page('Página seguiente',
                "page-nav__switch-page page-nav__switch-page--next", currentPage + 1, false, {
                    to: pathname, query: formQuery(queryParams, currentPage + 1)
                }));
        }
        else {
            pages.push(new page(maxPage, "page-nav__item page-nav__item--active", maxPage, true));
        }
    }
    // console.log('pages', pages);
    return (pages);
}

var PageList = React.createClass({
    render: function () {

        var data = Pagination(this.props.pathname, this.props.currentPage, this.props.maxPage,
            this.props.queryParams);
        var pageNodes = data.map(function (page) {
            return (
                <Page key={page.pageValue + page.pageText}
                      data={page}>
                </Page>
            );
        });

        return (
            <ul className="page-nav">
                {pageNodes}
            </ul>);
    }
});

var Page = React.createClass({
    render: function () {
        return (
            <li className={this.props.data.pageClassName}>{!this.props.data.current ?
                <Link to={`${this.props.data.url.to}`}
                      query={this.props.data.url.query}>{this.props.data.pageText}</Link> : <a>{this.props.data.pageText}</a>}
            </li>
        );
    }
});

module.exports = PageList;
