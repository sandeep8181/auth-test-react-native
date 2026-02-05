import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react';
import { TextInput } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { KeyboardAvoidingView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import LinearGradient from 'react-native';
// import { Navigation } from 'react-native-navigation';

const LoginScreen = ({ navigation }) => {
    
    const [Phone, setPhone] = useState("");
    const [Password, setPassword] = useState("")

    // using the Validation 

    const [phoneError,setPhoneError]=useState(false);
    const [PassError,setPassError]=useState(false);

    const storeData=async ()=>{

if(!Phone){
    setPhoneError(true)
}
else {
    setPhoneError(false)
}
if (!Password ){

    setPassError(true)
}
else{
    setPassError(false)
}
if(!Phone || !Password ){
    return false
}


try {
    await AsyncStorage.setItem('PHONE', Phone );
    await AsyncStorage.setItem(' PASSWORD', Password )
    console.log('saved');
    navigation.navigate('HomeScreen')
    Alert.alert ('Data seve ')

} catch(e) {
    console.log(e);
}

   };
    return (
        <LinearGradient
            colors={['#520b0be8', '#6b534b', '#eaada9']}
            style={{ flex: 1 }}

        >

            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
            >
            <View style={styles.container}>


                <Text style={styles.log} >LOGIN </Text>


                <View style={styles.back}>



                    <View >

                        <View>
                            <Text style={styles.num}> Enter Number</Text>
                        </View>
                        <TextInput
                            placeholder='Enter Number'
                            value={Phone}
                            onChangeText={setPhone}
                            keyboardType='phone-pad'
                            style={styles.phone}


                        />
                        {phoneError ? <Text>PlEase Enter Valid </Text> :null}
                        <View>
                            <Text style={styles.passwo}>
                                Password
                            </Text>
                        </View>
                        <TextInput
                            placeholder='Enter Password'
                            value={Password}
                            onChangeText={setPassword}
                            style={styles.phone}


                        />
                        {PassError ? <Text> Plaese Enter the Valid Number </Text>: null}

                    </View>
                    <View>
                        <TouchableOpacity style={styles.butt} onPress={() =>
                            navigation.navigate("OTPScreen")

                        }>
                            <Text style={styles.forgot}> Forgot Password </Text>

                        </TouchableOpacity>
                    </View>
                    <View>
                        <TouchableOpacity style={styles.but} onPress={storeData}
                        // onPress={() => navigation.navigate("HomeScreen")} 
                         >
                            <Text> SING UP </Text>

                        </TouchableOpacity>
                    </View>

                    {/* <Text style={{ fontSize: 18 }}> saved data : {savedName}</Text> */}
                    
                </View>

            </View>
            
        </KeyboardAvoidingView>
        </LinearGradient >
        
    )
}

export default LoginScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center"


    },
    back: {

        justifyContent: "center",
        //    alignContent:"center",

        width: 388,
        height: 623,
        backgroundColor: "#afa7a6e8",
        marginTop: 80,
        borderStartStartRadius: 60,
        borderTopRightRadius: 60,
        marginLeft: 3
        // borderTopStartRadius:100
        // borderRadius:60 "borderStartStartRadius",
        // borderStartStartRadius: "10",
    },
    log: {

        color: "white",
        marginTop: 100,
        fontWeight: "bold",
        fontSize: 30
    },
    phone: {
        width: 350,
        height: 50,
        borderRadius: 10,
        borderWidth: 2,
        marginLeft:15

    },
    pass: {

       
    },
    but: {
        alignItems: "center",
        justifyContent: "center",

        width: 350,
        height: 50,
        backgroundColor: "green",
        borderRadius: 15,
        marginLeft: 15
    },
    forgot:{
        alignItems:"flex-end",
        justifyContent:"flex-end",
        marginLeft:230
    },
    num:{
        fontSize:20,
        marginBottom:10,
        marginLeft:15
    },
    passwo:{
        fontSize:20,
        marginLeft:15,
        marginBottom:10
    }
})