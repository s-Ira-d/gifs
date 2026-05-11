import { Component } from "react";
import axios from "axios";
import "./GiftList.module.css";

const ApiKey = "b9VoeTwYGzQmOSTzMxPEabv0H6cqG6zv";

export class GifList extends Component {
  state = {
    gifs: [],
    loading: false,
    page: 0,
  };

  componentDidMount() {
    this.fetchGifs();
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevProps.keyword != this.props.keyword) {
      this.setState({ page: 0 }, () => this.fetchGifs());
    }
  }

  fetchGifs = async () => {
    this.setState({ loading: true });
    try {
      const offset = this.state.page * 12;
      const res = await axios.get("https://api.giphy.com/v1/gifs/search", {
        params: {
          api_key: ApiKey,
          q: this.props.keyword,
          limit: 12,
          offset,
        },
      });
      this.setState({ gifs: res.data.data, loading: false });
    } catch (e) {
      this.setState({ loading: false });
      console.log(e);
    }
  };

  nextPage = (prevState) => {
    this.setState((prev) => ({ page: prev.page + 1 }), this.fetchGifs);
  };

  prevPage = () => {
    if (this.state.page === 0) return;
    this.setState((prev) => ({ page: prev.page + 1 }), this.fetchGifs);
  };

  render() {
    return (
      <div>
        {this.state.loading ? (
          <h2>loading...</h2>
        ) : (
          <div>
            {this.state.gifs.map((gif) => (
              <img
                key={gif.id}
                alt={gif.title}
                src={gif.images.fixed_height.url}
              />
            ))}
          </div>
        )}
        <div className="pagination">
          <button onClick={this.prevPage}>prev</button>
          <button onClick={this.nextPage}>next</button>
        </div>
      </div>
    );
  }
}
