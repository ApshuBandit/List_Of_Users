import React from "react";
import { IoCloseCircleOutline, IoHammerSharp } from "react-icons/io5";
import AddUser from "./AddUser";



class User extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
                editForm: false,

        }
    }

    user = this.props.user;
  render() {
    return (
       <div className="user" >
            <IoCloseCircleOutline onClick={() => this.props.onDelete(this.user.id)} className="delete-icon"/>
            <IoHammerSharp onClick={() => this.setState({ editForm: !this.state.editForm })} className="edit-icon"/>

            <h3>{this.user.name} {this.user.lastname}</h3>
            <p>{this.user.email}</p>
            <p>{this.user.address.city}</p>
            <img src={`https://robohash.org/${this.user.id}?set=set${this.user.id % 3 + 1}`} alt="avatar" />
            <b>{this.user.isHappy ? "Happy :)" : "Not so happy :("}</b>

            {this.state.editForm && <AddUser user={this.user} onAdd={this.props.onEdit} />}
          </div>
       
    )
  }
}
  
    
  export default User;
  