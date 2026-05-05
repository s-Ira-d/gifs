import "./App.css";
import react, { Component } from "react";
import GifSearch from "./components/Search/Search.jsx";
import { GifList } from "./components/GifList/GifList.jsx";

class App extends Component {
  state = {
    keyword: "cat",
  };

  handleSearch = (word) => {
    this.setState({ keyword: word });
  };

  render() {
    return (
      <div className="App">
        <GifSearch onSearch={this.handleSearch} />
        <GifList keyword={this.state.keyword} />
      </div>
    );
  }
}

export default App;
