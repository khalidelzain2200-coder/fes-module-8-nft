import React from "react";
import NftCard from "../UI/NftCard";
import Skeleton from "../UI/Skeleton";

const AuthorItems = ({ items = [], authorImage, authorId, loading }) => {
  return (
    <div className="de_tab_content">
      <div className="tab-1">
        <div className="row">
          {loading
            ? new Array(8).fill(0).map((_, index) => (
                <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12" key={index}>
                  <div className="nft__item">
                    <div className="author_list_pp">
                      <Skeleton width="50px" height="50px" borderRadius="50%" />
                      <i className="fa fa-check"></i>
                    </div>
                    <div className="nft__item_wrap">
                      <Skeleton width="100%" height="260px" borderRadius="8px" />
                    </div>
                    <div className="nft__item_info" style={{ marginTop: "12px" }}>
                      <Skeleton width="140px" height="20px" />
                      <div style={{ marginTop: "8px" }}>
                        <Skeleton width="80px" height="16px" />
                      </div>
                    </div>
                  </div>
                </div>
              ))
            : items.map((item) => (
                <div className="col-lg-3 col-md-6 col-sm-6 col-xs-12" key={item.id}>
                  <NftCard
                    item={item}
                    authorImage={authorImage}
                    authorId={authorId}
                  />
                </div>
              ))}
        </div>
      </div>
    </div>
  );
};

export default AuthorItems;
