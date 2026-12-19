import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import AuthorBanner from "../images/author_banner.jpg";
import AuthorItems from "../components/author/AuthorItems";
import Skeleton from "../components/UI/Skeleton";

const DEFAULT_AUTHOR_ID = "83937449";

const Author = () => {
  const { authorId } = useParams();
  const resolvedAuthorId = authorId || DEFAULT_AUTHOR_ID;

  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setIsFollowing(false);
    setCopied(false);

    let isMounted = true;

    async function fetchAuthor() {
      setLoading(true);
      try {
        const { data } = await axios.get(
          `https://us-central1-nft-cloud-functions.cloudfunctions.net/authors?author=${resolvedAuthorId}`
        );
        if (isMounted) {
          setAuthor(data);
        }
      } catch (error) {
        console.error("Failed to fetch author:", error);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchAuthor();
    return () => {
      isMounted = false;
    };
  }, [resolvedAuthorId]);

  function handleCopyWallet() {
    if (!author?.address) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(author.address).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleToggleFollow() {
    setIsFollowing((prev) => !prev);
  }

  const followerCount = author ? author.followers + (isFollowing ? 1 : 0) : 0;

  return (
    <div id="wrapper">
      <div className="no-bottom no-top" id="content">
        <div id="top"></div>

        <section
          id="profile_banner"
          aria-label="section"
          className="text-light"
          data-bgimage="url(images/author_banner.jpg) top"
          style={{ background: `url(${AuthorBanner}) top` }}
        ></section>

        <section aria-label="section">
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                {loading || !author ? (
                  <div className="d_profile de-flex">
                    <div className="de-flex-col">
                      <div className="profile_avatar">
                        <Skeleton width="150px" height="150px" borderRadius="50%" />
                        <i className="fa fa-check"></i>
                        <div className="profile_name">
                          <h4>
                            <Skeleton width="200px" height="24px" />
                            <span className="profile_username">
                              <Skeleton width="100px" height="16px" />
                            </span>
                            <span id="wallet" className="profile_wallet">
                              <Skeleton width="250px" height="16px" />
                            </span>
                          </h4>
                        </div>
                      </div>
                    </div>
                    <div className="profile_follow de-flex">
                      <div className="de-flex-col">
                        <Skeleton width="150px" height="40px" borderRadius="6px" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="d_profile de-flex">
                    <div className="de-flex-col">
                      <div className="profile_avatar">
                        <img src={author.authorImage} alt={author.authorName} />
                        <i className="fa fa-check"></i>
                        <div className="profile_name">
                          <h4>
                            {author.authorName}
                            <span className="profile_username">
                              @{author.tag}
                            </span>
                            <span id="wallet" className="profile_wallet">
                              {author.address}
                            </span>
                            <button
                              type="button"
                              id="btn_copy"
                              title="Copy Text"
                              onClick={handleCopyWallet}
                            >
                              {copied ? "Copied!" : "Copy"}
                            </button>
                          </h4>
                        </div>
                      </div>
                    </div>
                    <div className="profile_follow de-flex">
                      <div className="de-flex-col">
                        <div className="profile_follower">
                          {followerCount} followers
                        </div>
                        <button
                          type="button"
                          className="btn-main"
                          onClick={handleToggleFollow}
                        >
                          {isFollowing ? "Unfollow" : "Follow"}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="col-md-12">
                <div className="de_tab tab_simple">
                  <AuthorItems
                    items={author?.nftCollection || []}
                    authorImage={author?.authorImage}
                    authorId={author?.authorId}
                    loading={loading}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Author;
