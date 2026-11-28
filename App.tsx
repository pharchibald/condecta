import React, { useMemo, useState } from 'react';
import {
  Alert, Image, KeyboardAvoidingView, Modal, Platform, Pressable,
  SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput,
  TouchableOpacity, View,
} from 'react-native';
import { C } from './src/theme';
import { events, initialFound, initialRequests, notices, spaces } from './src/data';
import type { FoundItem, Maintenance, Screen } from './src/data';

const logo = require('./assets/condecta-mark.png');

type ScreenInfo = { key: Screen; title: string; icon: string; subtitle: string };
const MENU: ScreenInfo[] = [
  { key: 'avisos', title: 'Comunicados', icon: '▤', subtitle: 'Tudo em dia' },
  { key: 'solicitacoes', title: 'Solicitações', icon: '⚒', subtitle: 'Peça e acompanhe' },
  { key: 'reservas', title: 'Reservas', icon: '▦', subtitle: 'Espaços comuns' },
  { key: 'eventos', title: 'Eventos', icon: '◷', subtitle: 'Participe' },
  { key: 'sustentabilidade', title: 'Sustentabilidade', icon: '♻', subtitle: 'Cuidado coletivo' },
  { key: 'comunidade', title: 'Ações comunitárias', icon: '♡', subtitle: 'Juntos fazemos mais' },
  { key: 'achados', title: 'Achados e perdidos', icon: '⌕', subtitle: 'Encontre e devolva' },
];
const TOP_TABS: { key: Screen; label: string; icon: string }[] = [
  { key: 'home', label: 'Início', icon: '⌂' },
  { key: 'avisos', label: 'Avisos', icon: '▤' },
  { key: 'solicitacoes', label: 'Serviços', icon: '⚒' },
  { key: 'comunidade', label: 'Comunidade', icon: '♡' },
  { key: 'perfil', label: 'Perfil', icon: '◉' },
];

type PillProps = { label: string; color?: string };
function Pill({ label, color = C.teal }: PillProps) {
  return <View style={[s.pill, { backgroundColor: color + '18' }]}><Text style={[s.pillText, { color }]}>{label}</Text></View>;
}
function SectionTitle({ children, right }: { children: React.ReactNode; right?: React.ReactNode }) {
  return <View style={s.sectionRow}><Text style={s.sectionTitle}>{children}</Text>{right}</View>;
}
function Card({ children, style }: { children: React.ReactNode; style?: any }) {
  return <View style={[s.card, style]}>{children}</View>;
}
function AppButton({ text, onPress, secondary = false, disabled = false }: { text: string; onPress: () => void; secondary?: boolean; disabled?: boolean }) {
  return <TouchableOpacity disabled={disabled} onPress={onPress} activeOpacity={0.8} style={[s.button, secondary && s.buttonOutline, disabled && { opacity: 0.5 }]}>
    <Text style={[s.buttonText, secondary && { color: C.teal }]}>{text}</Text>
  </TouchableOpacity>;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [requests, setRequests] = useState<Maintenance[]>(initialRequests);
  const [foundItems, setFoundItems] = useState<FoundItem[]>(initialFound);
  const [reserveIds, setReserveIds] = useState<number[]>([]);
  const [eventIds, setEventIds] = useState<number[]>([]);
  const [actionIds, setActionIds] = useState<number[]>([]);
  const [requestOpen, setRequestOpen] = useState(false);
  const [foundOpen, setFoundOpen] = useState(false);
  const [formTitle, setFormTitle] = useState('');
  const [formDetail, setFormDetail] = useState('');
  const [foundKind, setFoundKind] = useState<'Achado'|'Perdido'>('Achado');
  const [query, setQuery] = useState('');
  const title = MENU.find(m => m.key === screen)?.title ?? (screen === 'perfil' ? 'Meu perfil' : 'Início');

  function navigate(next: Screen) {
    setQuery('');
    setScreen(next);
  }
  function createRequest() {
    if (!formTitle.trim() || !formDetail.trim()) {
      Alert.alert('Preencha os campos', 'Informe o assunto e a descrição da solicitação.'); return;
    }
    setRequests(old => [{ id: Date.now(), title: formTitle.trim(), location: 'Área comum', detail: formDetail.trim(), status: 'Aberto' }, ...old]);
    setRequestOpen(false); setFormTitle(''); setFormDetail('');
    Alert.alert('Solicitação registrada', 'Seu pedido foi incluído nesta demonstração.');
  }
  function createFound() {
    if (!formTitle.trim() || !formDetail.trim()) {
      Alert.alert('Preencha os campos', 'Informe o objeto e o local.'); return;
    }
    setFoundItems(old => [{ id: Date.now(), title: formTitle.trim(), location: formDetail.trim(), kind: foundKind }, ...old]);
    setFoundOpen(false); setFormTitle(''); setFormDetail('');
    Alert.alert('Publicação criada', 'O item foi adicionado à demonstração.');
  }
  const filteredNotices = useMemo(() => notices.filter(n => `${n.title} ${n.desc}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const filteredFound = useMemo(() => foundItems.filter(n => `${n.title} ${n.location}`.toLowerCase().includes(query.toLowerCase())), [foundItems, query]);

  const Home = () => <>
    <View style={s.brandHeader}>
      <View style={s.brandBox}><Image source={logo} resizeMode="contain" style={s.brandImage} /></View>
      <View style={{ flex: 1 }}><Text style={s.brandName}>Con<Text style={{ color: C.teal }}>decta</Text></Text><Text style={s.brandSubtitle}>Residencial Demonstrativo</Text></View>
      <TouchableOpacity onPress={() => navigate('avisos')} style={s.circleButton}><Text style={s.circleButtonText}>☷</Text></TouchableOpacity>
    </View>
    <View style={s.hero}>
      <View style={s.heroCircle} />
      <Pill label="BEM-VINDO" color={C.green} />
      <Text style={s.heroTitle}>Olá, morador!</Text>
      <Text style={s.heroDesc}>Seu condomínio mais conectado, organizado e participativo.</Text>
      <TouchableOpacity onPress={() => navigate('avisos')} style={s.heroCTA}><Text style={s.heroCTAText}>Ver comunicados   →</Text></TouchableOpacity>
    </View>
    <SectionTitle>O que você precisa?</SectionTitle>
    <View style={s.tileGrid}>{MENU.map((item, index) => <TouchableOpacity key={item.key} activeOpacity={0.8} style={[s.tile, index % 3 === 0 && { backgroundColor: '#E2F2F5' }]} onPress={() => navigate(item.key)}>
      <Text style={s.tileIcon}>{item.icon}</Text><Text style={s.tileTitle}>{item.title}</Text><Text style={s.tileSub}>{item.subtitle}</Text>
    </TouchableOpacity>)}</View>
    <SectionTitle right={<Text style={s.inlineAction} onPress={() => navigate('avisos')}>Ver todos →</Text>}>Último comunicado</SectionTitle>
    <TouchableOpacity onPress={() => navigate('avisos')} activeOpacity={0.9}><Card>
      <Pill label="IMPORTANTE" color={C.salmon} />
      <Text style={[s.itemTitle, { marginTop: 10 }]}>{notices[0].title}</Text>
      <Text style={s.itemDesc}>{notices[0].desc}</Text>
      <Text style={s.itemMeta}>Aviso de demonstração</Text>
    </Card></TouchableOpacity>
    <View style={s.note}><Text style={s.noteText}>Protótipo acadêmico: os conteúdos exibidos são exemplos, não avisos reais do condomínio.</Text></View>
  </>;

  const Avisos = () => <>
    <Text style={s.pageLead}>Informações oficiais em um só lugar.</Text>
    <TextInput placeholder="Pesquisar comunicados" placeholderTextColor={C.muted} value={query} onChangeText={setQuery} style={s.search} />
    <SectionTitle>Comunicados recentes</SectionTitle>
    {filteredNotices.map(n => <Card key={n.id}>
      <View style={s.rowSpace}><Pill label={n.tag} color={n.tag === 'IMPORTANTE' ? C.salmon : C.teal}/><Text style={s.itemMeta}>{n.date}</Text></View>
      <Text style={[s.itemTitle, {marginTop: 10}]}>{n.title}</Text><Text style={s.itemDesc}>{n.desc}</Text>
    </Card>)}
    {!filteredNotices.length && <Text style={s.empty}>Nenhum comunicado corresponde à pesquisa.</Text>}
  </>;

  const Solicitacoes = () => <>
    <Text style={s.pageLead}>Abra pedidos e acompanhe o andamento.</Text>
    <AppButton text="+ Nova solicitação" onPress={() => {setFormTitle('');setFormDetail('');setRequestOpen(true);}}/>
    <SectionTitle>Minhas solicitações</SectionTitle>
    {requests.map(r => <Card key={r.id}>
      <View style={s.rowSpace}><Text style={s.itemMeta}>#{String(r.id).slice(-5)}</Text><Pill label={r.status} color={r.status === 'Resolvido' ? C.green : r.status === 'Aberto' ? C.salmon : C.amber}/></View>
      <Text style={[s.itemTitle, {marginTop: 9}]}>{r.title}</Text><Text style={s.itemMeta}>{r.location}</Text><Text style={s.itemDesc}>{r.detail}</Text>
    </Card>)}
  </>;

  const Reservas = () => <>
    <Text style={s.pageLead}>Explore e reserve os espaços compartilhados.</Text>
    <View style={s.note}><Text style={s.noteText}>Demonstração: as reservas ficam salvas apenas enquanto o aplicativo estiver aberto.</Text></View>
    {spaces.map(space => {
      const selected = reserveIds.includes(space.id);
      return <Card key={space.id}>
        <View style={s.rowSpace}><Text style={s.spaceSymbol}>{space.icon}</Text><Pill label={selected?'Reservado':'Disponível (demo)'} color={selected?C.green:C.teal}/></View>
        <Text style={s.itemTitle}>{space.name}</Text><Text style={s.itemMeta}>{space.people}</Text><Text style={s.itemDesc}>{space.about}</Text>
        <AppButton secondary={selected} text={selected?'Cancelar reserva':'Reservar para demonstração'} onPress={() => setReserveIds(old => selected?old.filter(i=>i!==space.id):[...old,space.id])}/>
      </Card>;
    })}
  </>;

  const Eventos = () => <>
    <Text style={s.pageLead}>Participe do que acontece na comunidade.</Text>
    {events.map(event => {
      const joined = eventIds.includes(event.id);
      return <Card key={event.id}>
        <View style={s.eventRow}>
          <View style={s.dateBlock}><Text style={s.dateDay}>{event.day}</Text><Text style={s.dateMonth}>{event.month}</Text></View>
          <View style={{flex:1}}><Pill label={event.label} color={event.label === 'Sustentabilidade'?C.green:C.teal}/><Text style={[s.itemTitle,{marginTop:9}]}>{event.title}</Text><Text style={s.itemMeta}>{event.time} · {event.location}</Text></View>
        </View>
        <AppButton secondary={joined} text={joined?'Presença confirmada ✓':'Confirmar participação'} onPress={() => setEventIds(old => joined?old.filter(i=>i!==event.id):[...old,event.id])}/>
      </Card>;
    })}
  </>;

  const Sustentabilidade = () => <>
    <View style={[s.hero, {backgroundColor:'#0F716E'}]}><Pill label="CONDÔMINIO CONSCIENTE" color={C.green}/><Text style={s.heroTitle}>Pequenas atitudes, grandes mudanças.</Text><Text style={s.heroDesc}>Um futuro melhor começa na nossa comunidade.</Text></View>
    <SectionTitle>Como participar</SectionTitle>
    <Card><Text style={s.itemTitle}>♻  Coleta seletiva</Text><Text style={s.itemDesc}>Separe papel, plástico, metal e vidro. Confira os locais de descarte indicados pela administração.</Text></Card>
    <Card><Text style={s.itemTitle}>◉  Descarte correto</Text><Text style={s.itemDesc}>Pilhas, eletrônicos e óleo usado precisam de pontos de coleta específicos.</Text></Card>
    <Card><Text style={s.itemTitle}>♡  Campanha sem desperdício</Text><Text style={s.itemDesc}>Compartilhe boas práticas para economizar água e energia nas áreas comuns.</Text></Card>
    <View style={s.note}><Text style={s.noteText}>Antes do piloto real, os pontos de coleta devem ser confirmados com o condomínio.</Text></View>
  </>;

  const Comunidade = () => <>
    <Text style={s.pageLead}>Ações que fortalecem a convivência.</Text>
    <View style={s.hero}><Pill label="VIDA EM COMUNIDADE" color={C.green}/><Text style={s.heroTitle}>Juntos, fazemos mais.</Text><Text style={s.heroDesc}>Participe de iniciativas que aproximam vizinhos.</Text></View>
    {[
      {id:1,title:'Campanha de doação', desc:'Arrecadação de roupas e alimentos para uma instituição parceira.'},
      {id:2,title:'Mutirão verde', desc:'Cuidar juntos do jardim e dos espaços de convivência.'},
      {id:3,title:'Oficina digital', desc:'Apoio para moradores que querem aprender a utilizar o aplicativo.'},
    ].map(a => {const joined=actionIds.includes(a.id);return <Card key={a.id}><Text style={s.itemTitle}>{a.title}</Text><Text style={s.itemDesc}>{a.desc}</Text><AppButton text={joined?'Participando ✓':'Quero participar'} secondary={joined} onPress={()=>setActionIds(old=>joined?old.filter(i=>i!==a.id):[...old,a.id])}/></Card>;})}
  </>;

  const Achados = () => <>
    <Text style={s.pageLead}>Objetos encontrados e perdidos dentro do condomínio.</Text>
    <AppButton text="+ Publicar item" onPress={() => {setFormTitle('');setFormDetail('');setFoundKind('Achado');setFoundOpen(true);}}/>
    <TextInput placeholder="Buscar objeto" placeholderTextColor={C.muted} value={query} onChangeText={setQuery} style={s.search} />
    {filteredFound.map(item => <Card key={item.id}><View style={s.rowSpace}><Pill label={item.kind} color={item.kind === 'Achado' ? C.green : C.salmon}/><Text style={s.itemMeta}>Registro de exemplo</Text></View>
      <Text style={[s.itemTitle,{marginTop:9}]}>{item.title}</Text><Text style={s.itemDesc}>Local: {item.location}</Text></Card>)}
    {!filteredFound.length && <Text style={s.empty}>Nenhum item encontrado.</Text>}
    <View style={s.note}><Text style={s.noteText}>Entregas de objetos devem ser confirmadas pela administração para proteger a propriedade dos moradores.</Text></View>
  </>;

  const Perfil = () => <>
    <View style={s.profileHeader}><View style={s.avatar}><Text style={s.avatarText}>M</Text></View><Text style={s.itemTitle}>Morador de demonstração</Text><Text style={s.itemMeta}>Perfil ilustrativo · Sem cadastro real</Text></View>
    <Card><Text style={s.itemTitle}>Meu condomínio</Text><Text style={s.itemDesc}>Residencial Demonstrativo</Text><Text style={s.itemMeta}>Ambiente de protótipo</Text></Card>
    <Card><Text style={s.itemTitle}>Sobre o Condecta</Text><Text style={s.itemDesc}>Projeto de extensão universitária com foco em comunicação, serviços, sustentabilidade e comunidade.</Text><Text style={s.itemMeta}>Versão 0.1.0 · Expo + React Native</Text></Card>
    <View style={s.note}><Text style={s.noteText}>Login, perfis reais de moradores e sincronização de dados serão implementados na próxima fase.</Text></View>
  </>;

  function modalBody(isRequest: boolean) {
    return <Modal visible={isRequest?requestOpen:foundOpen} animationType="slide" transparent onRequestClose={()=>isRequest?setRequestOpen(false):setFoundOpen(false)}>
      <KeyboardAvoidingView style={s.modalBackdrop} behavior={Platform.OS==='ios'?'padding':undefined}>
        <View style={s.modalPanel}>
          <View style={s.rowSpace}><Text style={s.modalTitle}>{isRequest?'Nova solicitação':'Publicar objeto'}</Text><TouchableOpacity onPress={()=>isRequest?setRequestOpen(false):setFoundOpen(false)}><Text style={s.close}>✕</Text></TouchableOpacity></View>
          {!isRequest && <View style={s.segment}><TouchableOpacity onPress={()=>setFoundKind('Achado')} style={[s.segmentItem,foundKind==='Achado'&&s.segmentActive]}><Text style={s.segmentText}>Achado</Text></TouchableOpacity><TouchableOpacity onPress={()=>setFoundKind('Perdido')} style={[s.segmentItem,foundKind==='Perdido'&&s.segmentActive]}><Text style={s.segmentText}>Perdido</Text></TouchableOpacity></View>}
          <Text style={s.fieldLabel}>{isRequest?'Assunto':'Qual objeto?'}</Text>
          <TextInput autoFocus placeholder={isRequest?'Ex.: torneira quebrada':'Ex.: carteira preta'} placeholderTextColor={C.muted} value={formTitle} onChangeText={setFormTitle} style={s.formInput}/>
          <Text style={s.fieldLabel}>{isRequest?'Descrição do problema':'Onde foi encontrado/perdido?'}</Text>
          <TextInput placeholder={isRequest?'Descreva a situação...':'Ex.: salão de festas'} placeholderTextColor={C.muted} multiline value={formDetail} onChangeText={setFormDetail} style={[s.formInput, {height:110, textAlignVertical:'top'}]}/>
          <AppButton text={isRequest?'Registrar solicitação':'Publicar item'} onPress={isRequest?createRequest:createFound}/>
          <Text style={s.modalFoot}>Os dados são temporários e desaparecem quando o app for reiniciado.</Text>
        </View>
      </KeyboardAvoidingView>
    </Modal>;
  }

  let content: React.ReactNode = null;
  switch (screen) {
    case 'home': content = Home(); break;
    case 'avisos': content = Avisos(); break;
    case 'solicitacoes': content = Solicitacoes(); break;
    case 'reservas': content = Reservas(); break;
    case 'eventos': content = Eventos(); break;
    case 'sustentabilidade': content = Sustentabilidade(); break;
    case 'comunidade': content = Comunidade(); break;
    case 'achados': content = Achados(); break;
    case 'perfil': content = Perfil(); break;
  }

  return <SafeAreaView style={s.safe}>
    <StatusBar backgroundColor={C.bg} barStyle="dark-content" />
    {screen !== 'home' && <View style={s.pageHeader}><TouchableOpacity onPress={()=>navigate('home')} style={s.backButton}><Text style={s.backText}>‹</Text></TouchableOpacity><View style={{flex:1}}><Text style={s.pageEyebrow}>CONDECTA · COMUNIDADE</Text><Text style={s.pageTitle}>{title}</Text></View></View>}
    <ScrollView style={s.scroll} contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">{content}</ScrollView>
    <View style={s.tabBar}>{TOP_TABS.map(tab=>{
      const active=tab.key===screen || (tab.key==='solicitacoes'&&['reservas','eventos'].includes(screen)) || (tab.key==='comunidade'&&['sustentabilidade','achados'].includes(screen));
      return <TouchableOpacity key={tab.key} accessibilityRole="tab" accessibilityState={{selected:active}} activeOpacity={0.7} onPress={()=>navigate(tab.key)} style={s.tab}>
        <Text style={[s.tabIcon,active&&{color:C.teal}]}>{tab.icon}</Text><Text style={[s.tabLabel,active&&{color:C.teal,fontWeight:'700'}]}>{tab.label}</Text>
      </TouchableOpacity>;
    })}</View>
    {modalBody(true)}
    {modalBody(false)}
  </SafeAreaView>;
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:C.bg},scroll:{flex:1},content:{paddingHorizontal:20,paddingBottom:28},
  brandHeader:{flexDirection:'row',alignItems:'center',gap:12,marginTop:18,marginBottom:20},
  brandBox:{width:55,height:55,borderRadius:17,backgroundColor:C.white,alignItems:'center',justifyContent:'center',overflow:'hidden'},
  brandImage:{width:47,height:45},brandName:{fontSize:27,fontWeight:'800',color:C.navy,letterSpacing:-1.3},brandSubtitle:{color:C.muted,fontSize:12,marginTop:2},
  circleButton:{height:42,width:42,backgroundColor:C.white,borderRadius:15,alignItems:'center',justifyContent:'center'},circleButtonText:{fontSize:23,color:C.navy},
  hero:{backgroundColor:C.navy,borderRadius:24,padding:22,overflow:'hidden',marginBottom:22},heroCircle:{position:'absolute',right:-50,top:-65,width:220,height:220,borderRadius:110,backgroundColor:'#205D70',opacity:.5},
  heroTitle:{fontWeight:'800',fontSize:27,color:C.white,lineHeight:32,marginTop:13,maxWidth:270},heroDesc:{fontSize:14,lineHeight:22,color:'#E2F1F2',marginTop:8,maxWidth:290},
  heroCTA:{alignSelf:'flex-start',backgroundColor:C.white,paddingVertical:11,paddingHorizontal:15,borderRadius:11,marginTop:17},heroCTAText:{fontSize:13,fontWeight:'800',color:C.navy},
  sectionRow:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:2,marginBottom:13},sectionTitle:{fontSize:19,fontWeight:'800',color:C.navy},inlineAction:{color:C.teal,fontWeight:'700',fontSize:12},
  tileGrid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',marginBottom:17},tile:{width:'48.2%',backgroundColor:C.white,borderRadius:17,padding:15,minHeight:123,marginBottom:11,borderWidth:1,borderColor:'#E8F0F3'},tileIcon:{fontSize:29,color:C.teal,marginBottom:8},tileTitle:{fontWeight:'800',fontSize:14,color:C.navy},tileSub:{fontSize:11.5,color:C.muted,marginTop:3},
  card:{backgroundColor:C.white,borderRadius:18,padding:17,marginBottom:12,borderWidth:1,borderColor:'#E8EFF2'},
  pill:{alignSelf:'flex-start',paddingVertical:6,paddingHorizontal:9,borderRadius:50},pillText:{fontSize:10,fontWeight:'800',letterSpacing:.25},
  itemTitle:{color:C.navy,fontSize:16,fontWeight:'800',lineHeight:22},itemMeta:{color:C.muted,fontSize:11.5,marginTop:3},itemDesc:{color:C.text,fontSize:13,lineHeight:20,marginTop:8},rowSpace:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8},
  note:{backgroundColor:'#E5F4F1',borderRadius:12,padding:13,marginTop:10,marginBottom:16},noteText:{fontSize:12,lineHeight:18,color:'#24736D'},
  pageHeader:{paddingHorizontal:18,paddingTop:15,paddingBottom:13,flexDirection:'row',gap:12,alignItems:'center',backgroundColor:C.bg},
  backButton:{width:40,height:42,backgroundColor:C.white,borderRadius:12,alignItems:'center',justifyContent:'center'},backText:{fontSize:30,color:C.navy,marginTop:-4},
  pageEyebrow:{color:C.teal,fontSize:10,fontWeight:'800',letterSpacing:1.5},pageTitle:{fontSize:24,fontWeight:'800',color:C.navy,letterSpacing:-.7,marginTop:2},
  pageLead:{fontSize:14,lineHeight:21,color:C.muted,marginTop:6,marginBottom:18},search:{borderColor:C.border,borderWidth:1,backgroundColor:C.white,borderRadius:13,paddingHorizontal:14,paddingVertical:12,color:C.navy,marginBottom:20,fontSize:13},empty:{color:C.muted,textAlign:'center',marginVertical:35},
  button:{backgroundColor:C.teal,borderRadius:12,paddingHorizontal:14,paddingVertical:13,alignItems:'center',justifyContent:'center',marginTop:12},buttonOutline:{backgroundColor:C.white,borderWidth:1,borderColor:C.teal},buttonText:{fontSize:13,fontWeight:'800',color:C.white},
  spaceSymbol:{fontSize:30,color:C.teal},eventRow:{flexDirection:'row',gap:14,alignItems:'flex-start'},dateBlock:{width:58,borderRadius:14,backgroundColor:'#E7F4F6',paddingVertical:10,alignItems:'center'},dateDay:{fontSize:24,color:C.navy,fontWeight:'900'},dateMonth:{color:C.teal,fontSize:10,fontWeight:'800'},
  profileHeader:{alignItems:'center',padding:20,marginBottom:12},avatar:{width:78,height:78,borderRadius:39,backgroundColor:C.navy,alignItems:'center',justifyContent:'center',marginBottom:13},avatarText:{fontSize:30,color:C.white,fontWeight:'800'},
  tabBar:{flexDirection:'row',backgroundColor:C.white,paddingTop:12,paddingBottom:Platform.OS==='ios'?12:16,borderTopWidth:1,borderTopColor:C.border},tab:{flex:1,alignItems:'center',gap:3},tabIcon:{color:C.muted,fontSize:23,fontWeight:'600'},tabLabel:{color:C.muted,fontSize:10},
  modalBackdrop:{flex:1,justifyContent:'flex-end',backgroundColor:'rgba(12,32,43,0.45)'},modalPanel:{backgroundColor:C.white,borderTopLeftRadius:24,borderTopRightRadius:24,padding:24,paddingBottom:Platform.OS==='ios'?35:24},modalTitle:{fontSize:20,fontWeight:'800',color:C.navy},close:{fontSize:22,color:C.muted},fieldLabel:{color:C.navy,fontSize:13,fontWeight:'700',marginBottom:8,marginTop:15},formInput:{borderWidth:1,borderColor:C.border,borderRadius:12,padding:13,fontSize:14,color:C.navy,backgroundColor:C.bg},modalFoot:{fontSize:11,color:C.muted,textAlign:'center',marginTop:16},
  segment:{flexDirection:'row',backgroundColor:C.bg,padding:3,borderRadius:12,marginTop:15},segmentItem:{flex:1,alignItems:'center',padding:9,borderRadius:9},segmentActive:{backgroundColor:C.pale},segmentText:{fontWeight:'700',color:C.navy,fontSize:13},
});
