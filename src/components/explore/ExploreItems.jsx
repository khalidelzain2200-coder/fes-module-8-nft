import React, { useEffect, useState } from "react";
import axios from "axios";
import NftCard from "../UI/NftCard";
import Skeleton from "../UI/Skeleton";

const ExploreItems = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(8);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function fetchExploreItems() {
      setLoading(true);
      try {
        const url = filter
          ? `https://us-central1-nft-cloud-functions.cloudfunctions.net/explore?filter=${filter}`
          : "https://us-central1-nft-cloud-functions.cloudfunctions.net/explore";
        const { data } = await axios.get(url);
        if (isMounted) {
          setItems(data);
        }
      } catch (error) {
        console.error("Failed to fetch explore items:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchExploreItems();
    return () => {
      isMounted = false;
    };
  }, [filter]);

  function handleFilterChange(event) {
    setFilter(event.target.value);
  }

  function handleLoadMore() {
    setVisibleCount((prev) => prev + 4);
  }

  return (
    <>
      <div>
        <select
          id="filter-items"
          value={filter}
          onChange={handleFilterChange}
        >
          <option value="">Default</option>
          <option value="price_low_to_high">Price, Low to High</option>
          <option value="price_high_to_low">Price, High to Low</option>
          <option value="likes_high_to_low">Most liked</option>
        </select>
      </div>

      {loading
        ? new Array(8).fill(0).map((_, index) => (
            <div
              key={index}
              className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
              style={{ display: "block", backgroundSize: "cover" }}
            >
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
        : items.slice(0, visibleCount).map((item) => (
            <div
              key={item.id}
              className="d-item col-lg-3 col-md-6 col-sm-6 col-xs-12"
              style={{ display: "block", backgroundSize: "cover" }}
            >
              <NftCard item={item} />
            </div>
          ))}

      {!loading && visibleCount < items.length && (
        <div className="col-md-12 text-center">
          <button
            type="button"
            id="loadmore"
            className="btn-main lead"
            onClick={handleLoadMore}
          >
            Load more
          </button>
        </div>
      )}
    </>
  );
};

export default ExploreItems;
