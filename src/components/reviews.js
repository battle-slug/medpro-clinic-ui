var React = require('react');

var ReviewList = React.createClass({


    render: function () {
        var reviewNodes = this.props.data===null?null:this.props.data.map(function (review) {
            return (
                <Review key={review.review_id} data={review}>
                </Review>
            );
        });
        return (
            <div className="avaliacoes brd-cyan-top"><h1>Avaliações</h1>{reviewNodes}</div>
        )
    }
});

var Review = React.createClass({
    render: function () {
        return (


            <div>
                <div>
                    <div>{this.props.data.authorName}</div>
                    <div>
                        <div>{this.props.data.scoreProf}</div>
                        <div className={"rating"+this.props.data.scoreProf}>
                            <div className="rating-static"></div>
                            Profisionalismo
                        </div>
                    </div>
                    <div>
                        <div>{this.props.data.scoreAtent}</div>
                        <div className={"rating"+this.props.data.scoreAtent}>
                            <div className="rating-static"></div>
                            Atenção
                        </div>
                    </div>
                    <div>
                        <div>{this.props.data.scorePrice}</div>
                        <div className={"rating"+this.props.data.scorePrice}>
                            <div className="rating-static"></div>
                            Preço\Qualidade
                        </div>
                    </div>
                </div>
                <div>
                    {this.props.data.reviewText}
                </div>
            </div>

        );
    }
});

module.exports = ReviewList;