import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useRef, useState } from 'react';
import { TextInput } from 'react-native';
import { KeyboardAvoidingView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';





const OTPScreen = ({navigation}) => {
    // const [OTP, setOTP] = useState();
    const inputRef = useRef(null);
    // const [OTP1, setOTP1] = useState();
    const inputRef1 = useRef(null);
    // const [OTP2, setOTP2] = useState();
    const inputRef2 = useRef(null);
    // const [OTP3, setOTP3] = useState();
    const inputRef3 = useRef(null);

    const [inputReferror, setInputReferror] = useState(false);
    const [inputReferror1, setInputReferror1] = useState(false);
    const [inputReferror2, setInputReferror2] = useState(false);
    const [inputReferror3, setInputReferror3] = useState(false);

    if (!inputRef.current) {
        setInputReferror(true)
    }
    else {

        setInputReferror(false)
    }
    if (!inputRef1.current) {
        setInputReferror1(true)
    } else {
        setInputReferror1(false)
    }
    if (!inputRef2.current) {
        setInputReferror2(true)

    } else {
        setInputReferror2(false)

    }
    if (!inputRef3.current) {
        setInputReferror3(true)

    } else {
        setInputReferror3(false)
    }

    if (!inputRef || inputRef1 || inputRef2 || inputRef3) {
        return null


    }

    return (
        //  <LinearGradient>
        <LinearGradient
            colors={['#7a3331e8', '#78645d', '#eaada9']}
            style={{ flex: 1 }}>


            <KeyboardAvoidingView
                style={{ flex: 1 }}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}>

                <View style={styles.container}>





                    <Text style={styles.Text}>Enter OTP </Text>
                    <Text style={styles.Text1}> Please type the verification in here</Text>

                    <View>
                        <View style={styles.Box}>
                            <TextInput
                                // placeholder='0'
                                maxLength={1}
                                // value={OTP}
                                ref={inputRef}
                                // onChangeText={setOTP}
                                onChangeText={(e) =>
                                    e && inputRef1.current.focus()
                                }
                                keyboardType='number-pad'
                                style={styles.input}
                            />
                            {inputReferror ? <Text> ? </Text> : null}

                            <TextInput
                                // placeholder='0'
                                maxLength={1}
                                // value={OTP1}
                                ref={inputRef1}
                                // onChangeText={setOTP1}
                                onChangeText={(e) =>
                                    e ? inputRef2.current.focus() : inputRef.current.focus()}
                                keyboardType='number-pad'
                                style={styles.input}
                            />

                            {inputReferror1 ? <Text> ?</Text> : null}


                            <TextInput
                                // placeholder='0'
                                maxLength={1}
                                // value={OTP2}
                                ref={inputRef2}
                                // onChangeText={setOTP2}
                                onChangeText={(e) =>
                                    e ? inputRef3.current.focus() : inputRef1.current.focus()}
                                keyboardType='number-pad'
                                style={styles.input}
                            />

                            {inputReferror2 ? <Text> ?</Text> : null}
                            <TextInput
                                // placeholder='0'
                                maxLength={1}
                                // value={OTP3}
                                ref={inputRef3}
                                // onChangeText={setOTP3}
                                onChangeText={(e) => !e && inputRef2.current.focus()}
                                keyboardType='number-pad'
                                style={styles.input}
                            />
                            {inputReferror3 ? <Text> ? </Text> : null}

                        </View>



                    </View>
                    <View>
                        <TouchableOpacity onPress={() => navigation.navigate("ForgotScreen")} style={styles.butt}>

                            <Text>Continue </Text>

                        </TouchableOpacity>
                    </View>
                </View>


            </KeyboardAvoidingView>
        </LinearGradient>
    )
}

export default OTPScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",

    },
    Text: {
        fontWeight: "bold",
        fontSize: 50,
        marginBottom: 10,

    },
    Text1: {
        fontSize: 23,
        marginBottom: 20

    },
    input: {

        borderWidth: 1,
        borderRadius: 10,
        width: 60,
        height: 60,
        textAlign: 'center',
        fontSize: 18,
        color: "black",
        marginTop: 100
    },
    Box: {
        flexDirection: "row",
        gap: 30,
        marginBottom: 100


    },
    butt: {
        alignItems: "center",
        justifyContent: "center",
        width: 370,
        height: 50,
        backgroundColor: "green",
        borderRadius: 10,
        // marginTop:300
    }

})