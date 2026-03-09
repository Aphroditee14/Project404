<<<<<<< HEAD
import { View, Text, Pressable, ToastAndroid, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import tw from 'twrnc';
import requestLocationPermission from '../custom_functions/askPer';
import WifiManager from 'react-native-wifi-reborn';
import TcpSocket from 'react-native-tcp-socket';
import { NativeModules } from 'react-native';

const StudentScreen = (props) => {
    const { back } = props
    const [status, setStatus] = useState(false);
    const [isConnecting, setIsConnecting] = useState(false);

    useEffect(() => {
        requestLocationPermission();
    }, []);

    const getGatewayIPAddress = async () => {
        if (!NativeModules.RNNetworkInfo) {
            console.log('RNNetworkInfo not available, using default gateway');
            return '192.168.43.1';
        }
        return await NativeModules.RNNetworkInfo.getGatewayIPAddress();
    }

    const subject_details = {
        code: "BT509",
        ssid: "BT509289yhsgty",
=======
import { View, Text, Pressable, ToastAndroid, ScrollView, PermissionsAndroid } from 'react-native'
import React, { useEffect, useState } from 'react'
import tw from 'twrnc';
import TetheringManager, { Network, Event, TetheringError } from '@react-native-tethering/wifi';
import requestLocationPermission from '../custom_functions/askPer';
import BackButton from './components/BackButton';
import InfoCard from './components/InfoCard';
import { Socket } from 'react-native-tcp'
import { NativeModules, Platform } from "react-native";


const StudentScreen = (props) => {
    const { back } = props
    const [status, setStatus] = useState(null);

    const { RNNetworkInfo } = NativeModules;

    const getGatewayIPAddress = async () => {
        return await RNNetworkInfo.getGatewayIPAddress();
    }

    const student_details = {
        uuid: "dc9axb6d-0899-4d0a-b208-6b8b46541e86",
        roll: 100200110,
        name: "Ashmi",
        f_name: "Raj Kumar",
    }
    const [studentSelected, setStudentSelected] = useState(student_details)

    const subject_details = {
        code: "BT509",
        ssid: "BT509hsgy11",
>>>>>>> 3d3e02ab0587486c40aab91f8a71e82044950e13
        password: "strongpassword"
    }

    const all_students = [
        {
            uuid: "dc9axb6d-0899-4d0a-b208-6b8b46541e86",
            roll: 100200110,
            name: "Ashmi",
            f_name: "Raj Kumar",
        },
<<<<<<< HEAD
=======

>>>>>>> 3d3e02ab0587486c40aab91f8a71e82044950e13
        {
            uuid: "dc9abb6d-0893-4x06-b208-6b8b46541e86",
            roll: 100200111,
            name: "Uday Mahajan",
            f_name: "Mahajan Singh",
        },
<<<<<<< HEAD
=======

>>>>>>> 3d3e02ab0587486c40aab91f8a71e82044950e13
        {
            uuid: "dc9abb6d-0893-4d06-e208-6b8b46541e86",
            roll: 100200112,
            name: "Naina Jain",
            f_name: "Raman Jain",
        },
<<<<<<< HEAD
=======

>>>>>>> 3d3e02ab0587486c40aab91f8a71e82044950e13
        {
            uuid: "dc9abb6d-0892-4d06-b208-6bxb46541e86",
            roll: 100200113,
            name: "Ujjwal Bansal",
            f_name: "Raju Bansaal",
        },
<<<<<<< HEAD
    ]

    const [studentSelected, setStudentSelected] = useState(all_students[0])

    const connectToServer = async (message, ip) => {
        try {
            const client = TcpSocket.createConnection({ port: 3000, host: ip }, () => {
                console.log('Connected to server');
                client.write(JSON.stringify(message));
            });

            client.on('data', (data) => {
                const receivedData = JSON.parse(data.toString());
                console.log('Server response:', receivedData);
                if (receivedData?.isMarked) {
                    console.log('Marked present successfully');
                    setStatus(true);
                    client.destroy();
                } else {
                    ToastAndroid.show('Not marked - student not found', ToastAndroid.LONG);
=======

        
    ]

    const connectToWebsokcet = async (message, ip) => {
        try {
            // Connect to WebSocket
            const client = new Socket();
            client.connect(3000, ip, () => {
                console.log('Connected to WebSocket');
                client.write(JSON.stringify(message));
            });

            // Handle received messages
            client.on('data', (data) => {
                const receivedData = JSON.parse(data.toString());
                console.log(receivedData)
                if (receivedData?.isMarked) {
                    console.log("present lag gyi");
                    setStatus(true)
>>>>>>> 3d3e02ab0587486c40aab91f8a71e82044950e13
                    client.destroy();
                }
            });

<<<<<<< HEAD
            client.on('error', (error) => {
                console.log('Socket error:', error);
                ToastAndroid.show('Connection error: ' + error.message, ToastAndroid.LONG);
            });

            client.on('close', () => {
                console.log('Connection closed');
            });

        } catch (error) {
            console.log('Error connecting to server:', error);
            ToastAndroid.show('Failed to connect to server', ToastAndroid.LONG);
        }
    }

    return (
        <ScrollView style={tw`bg-slate-950`}>

            {/* Header */}
            <View style={tw`bg-slate-800 p-4 flex flex-row items-center`}>
                <Pressable onPress={back} style={tw`mr-4`}>
                    <Text style={tw`text-white text-lg`}>← Back</Text>
                </Pressable>
                <Text style={tw`text-white text-xl font-bold`}>Student Attendance</Text>
            </View>

            <View style={tw`bg-slate-950 p-4`}>

                {/* Selected Student Info */}
                <View style={tw`bg-slate-800 rounded-lg p-4 mb-4`}>
                    <Text style={tw`text-white text-lg font-bold mb-2`}>Selected Student</Text>
                    <Text style={tw`text-gray-300`}>Name: {studentSelected.name}</Text>
                    <Text style={tw`text-gray-300`}>Roll: {studentSelected.roll}</Text>
                    <Text style={tw`text-gray-300`}>Father: {studentSelected.f_name}</Text>
                    <Text style={tw`text-gray-300`}>UUID: {studentSelected.uuid}</Text>
                </View>

                {/* Subject Info */}
                <View style={tw`bg-slate-800 rounded-lg p-4 mb-4`}>
                    <Text style={tw`text-white text-lg font-bold mb-2`}>Subject Info</Text>
                    <Text style={tw`text-gray-300`}>Code: {subject_details.code}</Text>
                    <Text style={tw`text-gray-300`}>SSID: {subject_details.ssid}</Text>
                    <Text style={tw`text-gray-300`}>Password: {subject_details.password}</Text>
                </View>

                {/* Mark Attendance Button */}
                <View style={tw`mb-4`}>
                    {status ?
                        <View style={tw`bg-green-500 p-4 rounded-lg`}>
                            <Text style={tw`text-white font-bold text-center text-lg`}>
                                ✅ Marked Present Successfully
                            </Text>
                        </View>
                        :
                        <Pressable
                            style={tw`${isConnecting ? 'bg-gray-500' : 'bg-blue-500'} p-4 rounded-lg`}
                            android_ripple={{ color: '#ccc' }}
                            disabled={isConnecting}
                            onPress={async () => {
                                try {
                                    setIsConnecting(true);
                                    ToastAndroid.show('Connecting to network...', ToastAndroid.SHORT);

                                    await WifiManager.connectToProtectedSSID(
                                        subject_details.ssid,
                                        subject_details.password,
                                        false,  // isWep
                                        false   // isHidden
                                    );

                                    ToastAndroid.show('Connected! Marking attendance...', ToastAndroid.SHORT);

                                    var ip = await getGatewayIPAddress();
                                    if (!ip) ip = '192.168.43.1';
                                    console.log('Gateway IP:', ip);

                                    await connectToServer({ studentSelected }, ip);

                                } catch (error) {
                                    console.log('Error:', JSON.stringify(error));
                                    ToastAndroid.show('Error: ' + error.message, ToastAndroid.LONG);
                                } finally {
                                    setIsConnecting(false);
                                }
                            }}
                        >
                            <Text style={tw`text-center font-bold text-black text-lg`}>
                                {isConnecting ? '⏳ Connecting...' : 'Mark My Attendance'}
                            </Text>
                        </Pressable>
                    }
                </View>

                {/* Select Student */}
                <View>
                    <Text style={tw`text-white text-lg font-bold mb-3`}>Select Student</Text>
                    {all_students.map((record) => (
                        <Pressable
                            key={record.uuid}
                            android_ripple={{ color: '#ccc' }}
                            style={tw`p-4 rounded-lg mb-2 ${studentSelected.uuid === record.uuid ? 'bg-blue-700' : 'bg-slate-700'}`}
                            onPress={() => {
                                setStudentSelected(record);
                                setStatus(false);
                            }}
                        >
                            <Text style={tw`text-white font-bold`}>{record.name}</Text>
                            <Text style={tw`text-gray-400`}>Roll: {record.roll}</Text>
                        </Pressable>
                    ))}
                </View>

            </View>
        </ScrollView>
=======
            // Handle connection errors
            client.on('error', (error) => {
                console.log('WebSocket connection error:', error);
            });

            // Handle connection close
            client.on('close', () => {
                console.log('WebSocket connection closed');
            });
        } catch (error) {
            console.log('Error connecting to WebSocket:', error);
        }
    }

    requestLocationPermission();

    return (
        <ScrollView style={tw`bg-slate-950`}>

            <BackButton pageTitle={"Student Attendance"} back={back} />

            <View style={tw`bg-slate-950 flex justify-center items-center`}>
                <InfoCard title={"Student Info"} details={studentSelected} />
                <InfoCard title={"Subject Info"} details={subject_details} />

                <View style={tw`flex flex-row items-stretch justify-between w-full m-4 px-5`}>
                    {status ?
                        <View style={tw`${status ? "bg-green-500" : "bg-slate-400"} p-4 w-full rounded`}>
                            <Text style={tw`font-bold text-center`}>{status ? "Marked Present Successfully" : "Request to Mark Present"}</Text>
                            {console.log(status)}
                        </View>
                        :
                        <Pressable
                            style={tw`bg-blue-500 text-center w-full p-4 flex justify-center rounded`}
                            android_ripple={{ color: '#ccc' }}
                            onPress={async () => {
                                await TetheringManager.setWifiEnabled();
                                const connection_status = await TetheringManager.connectToNetwork({
                                    ssid: subject_details.ssid,
                                    password: subject_details.password,
                                    isHidden: false,
                                    timeout: 10000,
                                })
                                console.log(connection_status)

                                var ip = await getGatewayIPAddress()
                                // console.log(ip)
                                if (!ip) {
                                    ip = '127.0.0.1'
                                }
                                console.log(ip)
                                connectToWebsokcet({ studentSelected }, ip)
                            }}
                        >
                            <Text style={tw`text-center font-bold text-black`}>Mark My Attendance</Text>
                        </Pressable>}

                </View >

                <View style={tw`flex items-stretch justify-between w-full m-4 px-5 gap-4`}>
                    <Text style={tw`text-lg font-bold`}>Select Student for testing</Text>
                    {all_students.map((record) => (
                        <View key={record.uuid} style={tw``}>
                            <Pressable android_ripple={{ color: '#ccc' }} style={tw`w-full bg-slate-500 rounded-md p-4`} onPress={() => {
                                setStudentSelected(record)
                                setStatus(false)
                            }}>
                                <Text>{record.name}</Text>
                            </Pressable>
                        </View>

                    ))}
                </View>
            </View>
        </ScrollView >
>>>>>>> 3d3e02ab0587486c40aab91f8a71e82044950e13
    )
}

export default StudentScreen