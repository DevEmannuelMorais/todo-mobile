# 📝 ToDo Mobile (React Native + Expo)

Aplicativo mobile para o sistema **ToDo List**, desenvolvido em **React Native** com **Expo** e integrado ao backend em **Node.js + Express + PostgreSQL**.  
Esse projeto foi criado para praticar desenvolvimento mobile multiplataforma, seguindo boas práticas de organização e consumo de APIs REST.

---

## 🚀 Tecnologias

- [React Native](https://reactnative.dev/)  
- [Expo](https://expo.dev/) – ambiente simplificado para apps mobile  
- [Axios](https://axios-http.com/) – requisições HTTP  
- [React Native Vector Icons](https://github.com/oblador/react-native-vector-icons) – ícones  
- [FlatList](https://reactnative.dev/docs/flatlist) – listas performáticas  

---

## 📂 Estrutura do Projeto

```
todo-mobile/
  ├── assets/           # ícones e imagens do app
  ├── components/       # componentes reutilizáveis (TodoItem, etc.)
  ├── screens/          # telas principais (HomeScreen, etc.)
  ├── services/         # funções de acesso à API (axios)
  ├── styles/           # estilos globais e constantes
  ├── App.js            # ponto inicial da aplicação
  ├── app.json          # config do Expo
  └── package.json
```

---

## ⚙️ Configuração do ambiente

1. Clone este repositório:
   ```bash
   git clone https://github.com/DevEmannuelMorais/TODO-MOBILE.git
   cd todo-mobile
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Certifique-se de que o **backend** está rodando (veja [ToDo API](https://github.com/DevEmannuelMorais/TODO-API)).  
   - Backend padrão: `http://localhost:3000`  
   - Para uso no celular, configure com **IP da máquina** ou **ngrok/localtunnel**:
     ```js
     // services/todoApi.js
     const api = axios.create({
       baseURL: "http://192.168.0.104:3000" // ou link do ngrok
     });
     ```

4. Inicie o Expo:
   ```bash
   npx expo start
   ```

5. Abra no celular com o app **Expo Go** (escaneando o QR Code).  

---

## 📌 Funcionalidades

- ➕ Criar nova tarefa  
- 📃 Listar tarefas existentes  
- ✅ Marcar/Desmarcar tarefa como concluída  
- ✏️ Editar título da tarefa  
- 🗑️ Deletar tarefa  

---

## 🛠️ Boas práticas aplicadas

- Separação de **screens**, **components**, **services** e **styles**  
- Uso de **hooks** (`useState`, `useEffect`)  
- Consumo de API centralizado com Axios  
- Uso de `FlatList` para melhor performance em listas  
- Compatível com Android e iOS via Expo  

---

## 📜 Licença

Projeto criado para fins de estudo.  
