import React from "react";




class AddUser extends React.Component {
userAdd = {}

constructor(props) {
    super(props);
    this.state = {
        name: "",
        lastname: "",
        age: 1,
        isHappy: false,
        bio: "",
    }


}

  render() {
    return (
       <form ref={(el) => this.myForm = el }>
            <input type="text" placeholder="Name" onChange={(event) => this.setState({ name: event.target.value })}/>
            <input type="text" placeholder="Last Name" onChange={(event) => this.setState({ lastname: event.target.value })}/>
            <input type="textarea" placeholder="Bio" onChange={(event) => this.setState({ bio: event.target.value })}/>
            <input type="number" placeholder="Age" onChange={(event) => this.setState({ age: parseInt(event.target.value) })}/>
            <input type="checkbox" id="isHappy" onChange={(event) => this.setState({ isHappy: event.target.checked })}/> <label htmlFor="isHappy">Is happy?</label>
            <button type="button" onClick={() =>
                {
                this.myForm.reset()
                this.userAdd = {
                    name: this.state.name,
                    lastname: this.state.lastname,
                    bio: this.state.bio,
                    age: this.state.age,
                    isHappy: this.state.isHappy,
            }
                if(this.props.user)
                    this.userAdd.id = this.props.user.id
                this.props.onAdd(this.userAdd)
                    }
                    }>Добавить пользователя</button>
       </form>
    )
  }
}
  
    
  export default AddUser;
  