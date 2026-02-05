import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react';
import { TextInput } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
// import { navigation } from 'react-native-navigation';

const ForgotScreen = ({ navigation }) => {
    const [Password, setPassword] = useState("");
    return (
      

        <LinearGradient
                     colors={['#7a3331e8', '#78645d', '#eaada9']} 
      style={{ flex: 1 }}
                       
                       >
        <View style={styles.container}>


            <Text style={styles.Text}>Confirme Password</Text>
            <View>
                <Text style={styles.tex1}> Password </Text>
                <View>
                    <TextInput
                        placeholder='New Password'
                        value={Password}
                        onChangeText={setPassword}
                        style={styles.pass}

                    />
                </View>
                <Text style={styles.conf}> Co-Password</Text>
                <View>
                    <TextInput
                        placeholder='Co-Password'
                        value={Password}
                        onChangeText={setPassword}
                        style={styles.pass}
                    />
                </View>



            </View>

            <TouchableOpacity style={styles.comp} onPress={() => navigation.navigate("LoginScreen")}>


                <Text> Confirm Password  </Text>

            </TouchableOpacity>


        </View>
        </LinearGradient>

    )
}

export default ForgotScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",

    },
    pass: {

        width: 350,
        height: 50,
        borderRadius: 10,
        borderWidth: 2,
        marginBottom:20
    },
    comp: {

        

      alignItems:"center",
        justifyContent:"center",

        width: 350,
        height: 50,
        backgroundColor: "green",
        borderRadius: 15,
        marginTop:100,
        // marginLeft: 
    },
    Text:{
        fontWeight:"bold",
        fontSize:30,
        marginBottom:30
    },
    tex1:{
        fontSize:20,
        marginBottom:10,

    },
    conf:{
        fontSize:20,
        marginBottom:10
    }
    



})