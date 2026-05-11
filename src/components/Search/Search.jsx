import { Component } from "react";
import "./Search.module.css"

class GifSearch extends Component {
  state = {
    inputValue: "",
  };

  handleChange = (event) => {
    this.setState({ inputValue: event.target.value });
  };

  handleSubmit = () => {
    this.props.onSearch(this.state.inputValue);
  };

  render() {
    return (
      <div>
        <input
          placeholder="Search..."
          type="text"
          value={this.state.inputValue}
          onChange={this.handleChange}
        />
        <button onClick={this.handleSubmit}>Search</button>
      </div>
    );
  }
}

export default GifSearch;
