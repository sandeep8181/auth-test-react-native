// import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
// import React, { useState } from 'react'
// import LinearGradient from 'react-native-linear-gradient'
// import AsyncStorage from '@react-native-async-storage/async-storage';
// // import { Button } from 'react-native'


// const HomeScreen = () => {
//   const [user,setUser]=useState('');

// const setData =async()=> {

//   await AsyncStorage.setItem("user", "sandeep  skjk")
// }
// const getData =async()=>{
//   const name =await AsyncStorage.getIata("user");
//   console.warn(name);
//   setUser(name)
// }
// const removeData= async()=>{
//   await AsyncStorage.removeItem("user")
//   setUser('')
// }


//   return (

//     <LinearGradient colors={['#7a3331e8', '#78645d', '#eaada9']} 
//       style={{ flex: 1 }} >
//     <View style={styles.container}>

//         <View>
//           <Text style={{fontSize:40}}> Async {user}</Text>


//           <TouchableOpacity onPress={getData}>
//             <Text>get Data   </Text>
//           </TouchableOpacity>
//           <TouchableOpacity onPress={setData}>
//             <Text> set Data</Text>
//           </TouchableOpacity>
//           <TouchableOpacity onPress={removeData}>
//             <Text> Remove  Data</Text>
//           </TouchableOpacity>

//           {/* <Button title='set Date' onPress={setData}/>
//           <Button title='Get Date' onPress={getData}/> */}
//         </View>
//       <Text>HomeScreen</Text>
//     </View>

//     </LinearGradient>
//   )
// }

// export default HomeScreen

// const styles = StyleSheet.create({
//     container:{
//         flex:1,
//         alignItems:"center",
//         justifyContent:"center"
//     }
// })


import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react';
import { TextInput } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// let names =[];
const HomeScreen = () => {

  const [name, setName] = useState('');
  const [savedName, setSavedName] = useState('');


  const storeData = async () => {

    // names.push(data);
    try {
      await AsyncStorage.setItem('DATA', name);
      console.log('saved');

      Alert.alert('Data Saved ')


    } catch (e) {
      // massage dall sakte hai 
      console.log(e);
    }
  };
  const getData = async () => {
    try {

      const value = await AsyncStorage.getItem('DATA'); 
      if (value !== null) {
        setSavedName(value);
        console.log('Data Get:', (value));
        Alert.alert('Show data')
      }
      // console.log('name:' + JSON.parse(name));

    } catch (e) {
      console.log(e)

    }


  };
  return (



    <View style={styles.container}>
      <View>

        <TextInput

          placeholder='Enter the number '
          value={name}
          onChangeText={setName}
          keyboardType='text'
          style={{ width: 300, height: 40, borderWidth: 2, borderRadius: 10, marginBottom: 30 }}
        />


      </View>

      <View>

        <TouchableOpacity style={{
          width: 300, height: 40, backgroundColor: "green", borderRadius: 10, alignItems: "center",
          justifyContent: "center", marginBottom: 50
        }} onPress={storeData}  >
          <Text style={{ color: "#fff" }}>save  Data</Text>

        </TouchableOpacity>
      </View>

      <View>
        <TouchableOpacity style={{
          width: 300, height: 40, backgroundColor: "green", borderRadius: 10, alignItems: "center",
          justifyContent: "center"
        }} onPress={getData}
        >



          <Text style={{ color: "#fff" }}>set Data</Text>

        </TouchableOpacity>

        <Text style={{ fontSize: 18 }} > saved data : {savedName}</Text>

      </View>
      <Text>HomeScreen</Text>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center"
  }
})