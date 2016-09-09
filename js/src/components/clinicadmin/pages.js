var React = require('react');
var Link = require('react-router').Link;

function formQuery(queryParams, page) {
    queryParams.page = page;
    return queryParams;
}

function Pagination(pathname, currentPage, maxPage, queryParams) {
    var pages = [];

    function page(pageText, pageClassName, pageValue, url) {
        this.pageText = pageText;
        this.pageClassName = pageClassName;
        this.pageValue = pageValue;
        this.url = url;
    }

    if (maxPage > 1) {

        if (currentPage > 1) {
            pages.push(new page("previous", "prev", currentPage - 1, {
                to: pathname, query: formQuery(queryParams, currentPage - 1)
            }));
            pages.push(new page("1", "first", 1, {
                to: pathname, query: formQuery(queryParams, 1)
            }));
        }

        for (var i = currentPage - 2; i < currentPage + 4; i++) {
            if (i > 0 && i <= maxPage && i != currentPage) {
                pages.push(new page(i, "page", i, {
                    to: pathname, query: formQuery(queryParams, i)
                }));
            }
            if (i == currentPage) {
                pages.push(new page(i, "page current", i, {
                    to: pathname, query: formQuery(queryParams, i)
                }));
            }
        }

        if (currentPage < maxPage) {
            pages.push(new page(next, "next", currentPage + 1, {
                to: pathname, query: formQuery(queryParams, currentPage + 1)
            }));
        }
    }

    return (pages);
}

var PageList = React.createClass({
    render: function () {
        var data = Pagination(this.props.searchType, this.props.entities.currentPage,
            this.props.entities.maxPage, this.props.queryParams);
        var pageNodes = data.map(function (page) {
            return (
                <Page key={page.pageValue + page.pageText} data={page}>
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
            <li className={this.props.data.pageClassName}><Link to={`${this.props.data.url.to}`}
                                                                query={this.props.data.url.query}>{this.props.data.pageText}</Link>
            </li>
        );
    }
});

module.exports = PageList;