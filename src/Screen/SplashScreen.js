import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import LinearGradient from 'react-native-linear-gradient';

const SplashScreen = ({navigation }) => {
    useEffect(()=> {
        const timer =setTimeout(()=>{
            navigation.replace('LoginScreen')
        }, 2000);
    })
  return (
    <LinearGradient
    colors={['#7a3331e8', '#78645d', '#eaada9']} 
      style={{ flex: 1 }}
      
      >
    <View style={styles.container}>
      <Text style={styles.Text}>SplashScreen</Text>
    </View>
    </LinearGradient>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
    container:{
        flex:1
    },
    Text:{
        justifyContent:"center",
        alignItems:"center"

    }
    
})