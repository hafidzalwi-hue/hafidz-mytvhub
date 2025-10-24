import React, { useState } from 'react';
import { SafeAreaView, View, Text, TouchableOpacity, FlatList, Linking, StyleSheet, Modal } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { WebView } from 'react-native-webview';

const CHANNELS = [
  { id: 'tv1', title: 'TV1', url: 'https://rtmklik.rtm.gov.my/live/1' },
  { id: 'tv2', title: 'TV2', url: 'https://rtmklik.rtm.gov.my/live/2' },
  { id: 'tv3', title: 'TV3', url: 'https://www.tonton.com.my/live/1-tv3' },
  { id: 'alhijrah', title: 'TV AlHijrah', url: 'https://www.tvalhijrah.com/live' }
];

export default function App() {
  const [selected, setSelected] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  function openChannel(channel) {
    setSelected(channel);
    setModalVisible(true);
  }

  function closeModal() {
    setModalVisible(false);
    setSelected(null);
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Hafidz.MYTV Hub</Text>
        <Text style={styles.headerSubtitle}>Malaysia Freeview Live</Text>
      </View>

      <FlatList data={CHANNELS} keyExtractor={i=>i.id} renderItem={({item})=> (
        <TouchableOpacity style={styles.card} onPress={()=>openChannel(item)}>
          <Text style={styles.title}>{item.title}</Text>
        </TouchableOpacity>
      )} />

      <Modal visible={modalVisible} animationType="slide" onRequestClose={closeModal}>
        <SafeAreaView style={{flex:1, backgroundColor:'#000'}}>
          <View style={{height:56,flexDirection:'row',alignItems:'center',justifyContent:'space-between',padding:12}}>
            <TouchableOpacity onPress={closeModal}><Text style={{color:'#fff'}}>Tutup</Text></TouchableOpacity>
            <Text style={{color:'#fff'}}>{selected?.title}</Text>
            <TouchableOpacity onPress={()=>Linking.openURL(selected?.url)}><Text style={{color:'#fff'}}>Buka</Text></TouchableOpacity>
          </View>
          {selected ? <WebView source={{uri:selected.url}} style={{flex:1}} /> : null}
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container:{flex:1,backgroundColor:'#0b0f13'}, header:{padding:16}, headerTitle:{color:'#fff',fontSize:20,fontWeight:'700'}, headerSubtitle:{color:'#b7c2cc'}, card:{padding:16,margin:8,backgroundColor:'#0f1720',borderRadius:8}, title:{color:'#fff'}
});
