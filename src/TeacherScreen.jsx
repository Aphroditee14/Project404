/* eslint-disable */
import { View, Text, Pressable, ToastAndroid, ScrollView, Linking } from 'react-native'
import React, { useState } from 'react'
import tw from 'twrnc';
import requestLocationPermission from '../custom_functions/askPer';
import TcpSocket from 'react-native-tcp-socket';

const TeacherScreen = (props) => {
    const { back } = props

    const lecturer_details = {
        sub_code: "BT509",
        uni_code: "2892",
        hash: "hsgty"
    }

    const subject_details = {
        ssid: lecturer_details.sub_code + lecturer_details.uni_code + lecturer_details.hash,
        password: "strongpassword"
    }

    const all_students = [
        {
            uuid: "dc9axb6d-0899-4d0a-b208-6b8b46541e86",
            roll: 100200110,
            name: "Ashmi",
            f_name: "Raj Kumar",
        },
        {
            uuid: "dc9abb6d-0893-4x06-b208-6b8b46541e86",
            roll: 100200111,
            name: "Uday Mahajan",
            f_name: "Mahajan Singh",
        },
        {
            uuid: "dc9abb6d-0893-4d06-e208-6b8b46541e86",
            roll: 100200112,
            name: "Naina Jain",
            f_name: "Raman Jain",
        },
        {
            uuid: "dc9abb6d-0892-4d06-b208-6bxb46541e86",
            roll: 100200113,
            name: "Ujjwal Bansal",
            f_name: "Raju Bansaal",
        },
    ]

    const [studentsState, setStudentsState] = useState(all_students);
    const [server, setServer] = useState(null);
    const [isRunning, setIsRunning] = useState(false);

    const startServer = () => {
        try {
            const newServer = TcpSocket.createServer((socket) => {
                console.log('Client connected');

                socket.on('data', (data) => {
                    try {
                        var Jsondata = JSON.parse(data);
                        const isJsondataInStudents = all_students.find(
                            student => student.uuid === Jsondata.studentSelected.uuid
                        );

                        if (isJsondataInStudents) {
                            console.log('Student found, marking present');
                            isJsondataInStudents.is_marked = true;
                            setStudentsState([...all_students]);
                            ToastAndroid.show(`${isJsondataInStudents.name} marked present`, ToastAndroid.SHORT);
                            socket.write(JSON.stringify({
                                message: "Marked Successfully",
                                isMarked: true
                            }));
                        } else {
                            console.log('Student not found');
                            socket.write(JSON.stringify({
                                message: "Student not found",
                                isMarked: false
                            }));
                        }
                    } catch (e) {
                        console.log('Error parsing data:', e);
                    }
                });

                socket.on('error', (error) => {
                    console.log('Socket error:', error);
                });

                socket.on('close', () => {
                    console.log('Client disconnected');
                });
            });

            newServer.on('error', (error) => {
                console.log('Server error:', error);
                ToastAndroid.show('Server error: ' + error.message, ToastAndroid.LONG);
            });

            newServer.listen({ port: 3000, host: '0.0.0.0' }, () => {
                console.log('Server listening on port 3000');
                ToastAndroid.show('Server started', ToastAndroid.SHORT);
            });

            setServer(newServer);
            setIsRunning(true);

        } catch (error) {
            console.log('Failed to start server:', error);
            ToastAndroid.show('Failed to start server: ' + error.message, ToastAndroid.LONG);
        }
    }

    const stopServer = () => {
        if (server) {
            server.close(() => {
                console.log('Server closed');
                ToastAndroid.show('Server stopped', ToastAndroid.SHORT);
            });
            setServer(null);
            setIsRunning(false);
        }
    }

    return (
        <ScrollView style={tw`bg-slate-950`}>

            {/* Header */}
            <View style={tw`bg-slate-800 p-4 flex flex-row items-center`}>
                <Pressable onPress={back} style={tw`mr-4`}>
                    <Text style={tw`text-white text-lg`}>← Back</Text>
                </Pressable>
                <Text style={tw`text-white text-xl font-bold`}>Teacher's Portal</Text>
            </View>

            <View style={tw`bg-slate-950 p-4`}>

                {/* Subject Info Card */}
                <View style={tw`bg-slate-800 rounded-lg p-4 mb-4`}>
                    <Text style={tw`text-white text-lg font-bold mb-2`}>Subject Info</Text>
                    <Text style={tw`text-gray-300`}>SSID: {subject_details.ssid}</Text>
                    <Text style={tw`text-gray-300`}>Password: {subject_details.password}</Text>
                </View>

                {/* Hotspot Instructions */}
                <View style={tw`bg-yellow-900 rounded-lg p-4 mb-4`}>
                    <Text style={tw`text-yellow-300 font-bold mb-1`}>⚠️ Before Starting:</Text>
                    <Text style={tw`text-yellow-200`}>1. Press "Open Hotspot Settings" below</Text>
                    <Text style={tw`text-yellow-200`}>2. Enable your hotspot manually</Text>
                    <Text style={tw`text-yellow-200`}>3. Set SSID to: {subject_details.ssid}</Text>
                    <Text style={tw`text-yellow-200`}>4. Set Password to: {subject_details.password}</Text>
                    <Text style={tw`text-yellow-200`}>5. Come back and press "Start Taking Attendance"</Text>
                </View>

                {/* Open Hotspot Settings Button */}
                <Pressable
                    style={tw`bg-yellow-400 p-3 rounded-lg mb-4`}
                    android_ripple={{ color: '#fff' }}
                    onPress={async () => {
                        try {
                            await requestLocationPermission();
                            await Linking.sendIntent('android.settings.WIRELESS_SETTINGS');
                        } catch (error) {
                            console.log('Settings error:', JSON.stringify(error));
                            ToastAndroid.show('Could not open settings: ' + error.message, ToastAndroid.LONG);
                        }
                    }}>
                    <Text style={tw`text-center text-black font-bold`}>Open Hotspot Settings</Text>
                </Pressable>

                {/* Status */}
                <View style={tw`mb-4`}>
                    <Text style={tw`${isRunning ? 'text-green-400' : 'text-red-400'} font-bold text-center text-lg`}>
                        {isRunning ? '🟢 Attendance in Progress' : '🔴 Attendance Not Started'}
                    </Text>
                </View>

                {/* Start / Stop Buttons */}
                <View style={tw`flex flex-row justify-between mb-4`}>
                    <Pressable
                        style={tw`bg-green-400 w-5/12 h-20 flex justify-center items-center rounded-lg ${isRunning ? 'opacity-40' : 'opacity-100'}`}
                        android_ripple={{ color: '#fff' }}
                        disabled={isRunning}
                        onPress={async () => {
                            try {
                                await requestLocationPermission();
                                startServer();
                            } catch (error) {
                                console.log('Start error:', JSON.stringify(error));
                                ToastAndroid.show('Error: ' + error.message, ToastAndroid.LONG);
                            }
                        }}
                    >
                        <Text style={tw`text-black font-bold text-center`}>Start Taking Attendance</Text>
                    </Pressable>

                    <Pressable
                        style={tw`bg-red-500 w-5/12 h-20 flex justify-center items-center rounded-lg ${!isRunning ? 'opacity-40' : 'opacity-100'}`}
                        android_ripple={{ color: '#fff' }}
                        disabled={!isRunning}
                        onPress={() => {
                            try {
                                stopServer();
                                ToastAndroid.show('Server stopped. Disable hotspot manually.', ToastAndroid.LONG);
                            } catch (error) {
                                console.log('Stop error:', JSON.stringify(error));
                                ToastAndroid.show('Error: ' + error.message, ToastAndroid.LONG);
                            }
                        }}
                    >
                        <Text style={tw`text-black font-bold text-center`}>Stop Taking Attendance</Text>
                    </Pressable>
                </View>

                {/* Students List */}
                <View style={tw`mb-4`}>
                    <Text style={tw`text-white text-xl font-bold mb-3`}>Students</Text>
                    {studentsState.map((student) => (
                        <View
                            key={student.uuid}
                            style={tw`flex flex-row justify-between items-center p-4 mb-2 rounded-lg ${student.is_marked ? 'bg-green-800' : 'bg-slate-700'}`}
                        >
                            <View>
                                <Text style={tw`text-white font-bold`}>{student.name}</Text>
                                <Text style={tw`text-gray-400`}>Roll: {student.roll}</Text>
                                <Text style={tw`text-gray-400`}>Father: {student.f_name}</Text>
                            </View>
                            <View style={tw`${student.is_marked ? 'bg-green-500' : 'bg-red-500'} px-3 py-1 rounded-full`}>
                                <Text style={tw`text-white font-bold`}>
                                    {student.is_marked ? 'Present' : 'Absent'}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>

            </View>
        </ScrollView>
    )
}

export default TeacherScreen

