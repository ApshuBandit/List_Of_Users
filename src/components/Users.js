import React from "react";
import User from "./User";
class Users extends React.Component {
  
  
  render() {

    const { users } = this.props;


    if (users.length === 0) {
      return (
        <div className="user">
          <h3>No users found</h3>
        </div>
      );
    }
    else
    return (
      <div>
        {this.props.users.map((el) => (
          <User onEdit={this.props.onEdit} onDelete={this.props.onDelete} key={el.id} user={el}/>
        ))}
      </div>
    );
  }
}

export default Users;