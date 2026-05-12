import React, { Component } from 'react'
import { StyleSheet, SafeAreaView,} from 'react-native';
import { withNavigation } from 'react-navigation';
import Header from '../Components/Header'
import TripBasics from '../Components/TripBasics'



class Test extends Component {
    static navigationOptions = {
        drawerLabel: 'Notifications',
    
        
      };
  constructor(props) {
    super(props)
    this.state = {
      open: false
    }
  }

  handleOpenSignIn = () => {
    this.setState({ open: true })
  }

  onCloseSignIn = () => {
    this.setState({ open: false })
  }

  render() {
    const { isSignedIn, classes } = this.props
    const { open } = this.state

 
    return (
      <>
      <Header navigation={this.props.navigation}/>
      <SafeAreaView style={styles.container}>
          

    <TripBasics />
    
    </SafeAreaView>
          
      </>
    )
  }
}



export default withNavigation(Test)



const styles = StyleSheet.create({
    container: {
        backgroundColor: 'red'
    },
});
