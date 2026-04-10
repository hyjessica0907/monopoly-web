import React, { useState, useEffect, useRef } from 'react';
import { Users, Dices, AlertCircle, CheckCircle2, Home, User, Wallet, Pause, Play, RotateCcw } from 'lucide-react';

// --- 遊戲資料設定 ---
const BOARD_SIZE = 24; // 7x7 的外框，共 24 格

const SPACE_TYPES = {
  START: 'START',
  PROPERTY: 'PROPERTY',
  EVENT: 'EVENT',
  JAIL: 'JAIL',
  FREE_PARKING: 'FREE_PARKING',
  GO_TO_JAIL: 'GO_TO_JAIL',
  TAX: 'TAX'
};

const BOARD_DATA = [
  { id: 0, name: '🚀 發薪日', type: SPACE_TYPES.START, desc: '經過領 $2000', color: 'bg-green-200' },
  { id: 1, name: '巷口手搖飲', type: SPACE_TYPES.PROPERTY, price: 200, rent: 50, color: 'bg-pink-300' },
  { id: 2, name: '❓ 機會', type: SPACE_TYPES.EVENT, color: 'bg-orange-200' },
  { id: 3, name: '文青咖啡廳', type: SPACE_TYPES.PROPERTY, price: 600, rent: 100, color: 'bg-pink-300' },
  { id: 4, name: '買機械鍵盤', type: SPACE_TYPES.PROPERTY, price: 1000, rent: 200, color: 'bg-blue-300' },
  { id: 5, name: '🚂 捷運站', type: SPACE_TYPES.PROPERTY, price: 1500, rent: 300, color: 'bg-gray-300' },
  { id: 6, name: '😵 Bug地獄', type: SPACE_TYPES.JAIL, desc: '探監休息', color: 'bg-red-200' },
  { id: 7, name: '買最新iPhone', type: SPACE_TYPES.PROPERTY, price: 3500, rent: 500, color: 'bg-purple-300' },
  { id: 8, name: '💸 命運', type: SPACE_TYPES.EVENT, color: 'bg-yellow-200' },
  { id: 9, name: '投資VTuber', type: SPACE_TYPES.PROPERTY, price: 2000, rent: 400, color: 'bg-purple-300' },
  { id: 10, name: '訂閱ChatGPT', type: SPACE_TYPES.PROPERTY, price: 800, rent: 150, color: 'bg-purple-300' },
  { id: 11, name: '🚂 高鐵站', type: SPACE_TYPES.PROPERTY, price: 1500, rent: 300, color: 'bg-gray-300' },
  { id: 12, name: '☕ 摸魚區', type: SPACE_TYPES.FREE_PARKING, desc: '免費停車', color: 'bg-teal-200' },
  { id: 13, name: '買PS5', type: SPACE_TYPES.PROPERTY, price: 1500, rent: 250, color: 'bg-orange-300' },
  { id: 14, name: '❓ 機會', type: SPACE_TYPES.EVENT, color: 'bg-orange-200' },
  { id: 15, name: '買高階顯卡', type: SPACE_TYPES.PROPERTY, price: 3000, rent: 600, color: 'bg-orange-300' },
  { id: 16, name: '繳綜合所得稅', type: SPACE_TYPES.TAX, price: 1000, color: 'bg-red-100' },
  { id: 17, name: '🚂 機場', type: SPACE_TYPES.PROPERTY, price: 1500, rent: 300, color: 'bg-gray-300' },
  { id: 18, name: '🚨 抓包滑手機', type: SPACE_TYPES.GO_TO_JAIL, desc: '去Bug地獄', color: 'bg-red-300' },
  { id: 19, name: '雲端伺服器', type: SPACE_TYPES.PROPERTY, price: 2500, rent: 500, color: 'bg-indigo-300' },
  { id: 20, name: '💸 命運', type: SPACE_TYPES.EVENT, color: 'bg-yellow-200' },
  { id: 21, name: '信義區豪宅', type: SPACE_TYPES.PROPERTY, price: 8000, rent: 1500, color: 'bg-indigo-300' },
  { id: 22, name: '投資台積電', type: SPACE_TYPES.PROPERTY, price: 5000, rent: 1000, color: 'bg-indigo-300' },
  { id: 23, name: '買下外星飛船', type: SPACE_TYPES.PROPERTY, price: 10000, rent: 2000, color: 'bg-red-400' }
];

const EVENTS = [
  { text: '走在路上撿到錢', amount: 500 },
  { text: '統一發票中獎！', amount: 1000 },
  { text: '被老闆加薪，太爽啦', amount: 2000 },
  { text: '機車拋錨，付修理費', amount: -800 },
  { text: '投資虛擬幣暴跌，被割韭菜', amount: -1500 },
  { text: '參加黑客松獲得冠軍獎金', amount: 3000 },
  { text: '忘記繳卡費，產生違約金', amount: -500 },
  { text: '遇到詐騙集團，損失慘重', amount: -2000 }
];

const FUNNY_NAMES = [
  '薪水小偷', '肝苦工程師', '產品背鍋俠', '抓Bug大師', 
  '財富自由韭菜', '通宵改版鬼', '喝拿鐵的貓', '鍵盤毀滅者',
  '無情打工人', '需求變更魔人', '摸魚達人', '全端打雜工',
  '資深複製貼上', '週末加班機', '專案延遲王', '報價終結者'
];

const PLAYER_COLORS = ['bg-blue-600', 'bg-red-600', 'bg-green-600', 'bg-yellow-400'];
const TOKEN_COLORS = ['bg-blue-500', 'bg-red-500', 'bg-green-500', 'bg-yellow-400'];

// --- 輔助函式：計算網格座標 ---
const getGridArea = (index) => {
  if (index === 0) return '7 / 7';
  if (index >= 1 && index <= 5) return `7 / ${7 - index}`;
  if (index === 6) return '7 / 1';
  if (index >= 7 && index <= 11) return `${7 - (index - 6)} / 1`;
  if (index === 12) return '1 / 1';
  if (index >= 13 && index <= 17) return `1 / ${1 + (index - 12)}`;
  if (index === 18) return '1 / 7';
  if (index >= 19 && index <= 23) return `${1 + (index - 18)} / 7`;
  return 'auto';
};

export default function App() {
  const [gameState, setGameState] = useState('setup'); // 'setup', 'playing'
  const [players, setPlayers] = useState([]);
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [board, setBoard] = useState(BOARD_DATA);
  const [logs, setLogs] = useState([]);
  const [diceResult, setDiceResult] = useState(null);
  const [modal, setModal] = useState({ show: false, title: '', message: '', actions: [] });
  const [isPaused, setIsPaused] = useState(false); // 新增暫停狀態

  // --- 初始化畫面狀態 ---
  const [setupData, setSetupData] = useState([
    { name: '玩家 1', active: true },
    { name: '玩家 2', active: true },
    { name: '', active: false },
    { name: '', active: false },
  ]);

  const generateRandomName = (idx) => {
    const randomName = FUNNY_NAMES[Math.floor(Math.random() * FUNNY_NAMES.length)];
    const newData = [...setupData];
    newData[idx].name = randomName;
    setSetupData(newData);
  };

  const addLog = (msg) => {
    setLogs(prev => [msg, ...prev].slice(0, 15));
  };

  const startGame = () => {
    const activePlayers = setupData.filter(p => p.active).map((p, idx) => ({
      id: idx,
      name: p.name,
      color: PLAYER_COLORS[idx],
      tokenColor: TOKEN_COLORS[idx],
      position: 0,
      money: 15000,
      inJail: false,
      jailTurns: 0
    }));

    if (activePlayers.length < 2) {
      alert("至少需要兩名玩家！"); // Note: Custom modal preferred, but simple alert for setup is okay. Let's use our modal.
      setModal({
        show: true, title: '設定錯誤', message: '至少需要兩名玩家才能開始遊戲！',
        actions: [{ label: '了解', onClick: () => setModal({ show: false }) }]
      });
      return;
    }

    setPlayers(activePlayers);
    setBoard(BOARD_DATA.map(space => ({ ...space, ownerId: null })));
    setGameState('playing');
    setCurrentPlayerIndex(0);
    setLogs(['遊戲開始！每個玩家獲得初始資金 $15000']);
  };

  const rollDice = () => {
    if (modal.show || isPaused) return; // 有對話框或暫停時不能擲骰

    const currentPlayer = players[currentPlayerIndex];
    if (currentPlayer.money < 0) {
      addLog(`${currentPlayer.name} 破產了，跳過回合。`);
      nextTurn();
      return;
    }

    const steps = Math.floor(Math.random() * 6) + 1;
    setDiceResult(steps);
    addLog(`${currentPlayer.name} 擲出了 ${steps} 點`);

    if (currentPlayer.inJail) {
      if (steps === 6) {
        addLog(`${currentPlayer.name} 擲出 6，成功逃出 Bug 地獄！`);
        movePlayer(currentPlayer, steps);
      } else {
        const newPlayers = [...players];
        newPlayers[currentPlayerIndex].jailTurns += 1;
        if (newPlayers[currentPlayerIndex].jailTurns >= 3) {
           addLog(`${currentPlayer.name} 待滿三回合，繳交 $500 保釋金出獄！`);
           newPlayers[currentPlayerIndex].money -= 500;
           newPlayers[currentPlayerIndex].inJail = false;
           newPlayers[currentPlayerIndex].jailTurns = 0;
           setPlayers(newPlayers);
           setTimeout(() => nextTurn(), 1000);
        } else {
           addLog(`${currentPlayer.name} 逃獄失敗，繼續 debug。`);
           setPlayers(newPlayers);
           setTimeout(() => nextTurn(), 1000);
        }
      }
      return;
    }

    movePlayer(currentPlayer, steps);
  };

  const movePlayer = (player, steps) => {
    let newPosition = player.position + steps;
    let passedGo = false;
    let bonusMoney = 0;

    if (newPosition >= BOARD_SIZE) {
      newPosition = newPosition % BOARD_SIZE;
      passedGo = true;
      bonusMoney = 2000;
    }

    const newPlayers = [...players];
    newPlayers[currentPlayerIndex].position = newPosition;
    
    if (passedGo) {
      newPlayers[currentPlayerIndex].money += bonusMoney;
      addLog(`${player.name} 經過發薪日，領取薪水 $2000！`);
    }

    if (player.inJail) {
       newPlayers[currentPlayerIndex].inJail = false;
       newPlayers[currentPlayerIndex].jailTurns = 0;
    }

    setPlayers(newPlayers);

    // 延遲處理格子事件，讓玩家看到棋子移動
    setTimeout(() => {
      handleSpaceLanding(newPosition, newPlayers);
    }, 500);
  };

  const handleSpaceLanding = (position, currentPlayersList) => {
    const space = board[position];
    const player = currentPlayersList[currentPlayerIndex];

    switch (space.type) {
      case SPACE_TYPES.PROPERTY:
        if (space.ownerId === null) {
          if (player.money >= space.price) {
            setModal({
              show: true,
              title: `購買地產`,
              message: `要花費 $${space.price} 購買「${space.name}」嗎？\n(過路費為 $${space.rent})`,
              actions: [
                { label: '購買', onClick: () => buyProperty(space.id, player.id), primary: true },
                { label: '取消', onClick: () => { setModal({ show: false }); nextTurn(); } }
              ]
            });
          } else {
            addLog(`${player.name} 資金不足，無法購買 ${space.name}`);
            nextTurn();
          }
        } else if (space.ownerId !== player.id) {
          payRent(space, player, currentPlayersList);
        } else {
          addLog(`${player.name} 回到自己的地盤「${space.name}」`);
          nextTurn();
        }
        break;

      case SPACE_TYPES.EVENT:
        triggerEvent(player, currentPlayersList);
        break;

      case SPACE_TYPES.TAX:
        addLog(`${player.name} 繳納稅金 $${space.price}`);
        updateMoney(player.id, -space.price, currentPlayersList);
        nextTurn();
        break;

      case SPACE_TYPES.GO_TO_JAIL:
        addLog(`🚨 ${player.name} 被抓去 Bug 地獄加班了！`);
        const newPlayers = [...currentPlayersList];
        newPlayers[currentPlayerIndex].position = 6; // Bug地獄的 ID
        newPlayers[currentPlayerIndex].inJail = true;
        setPlayers(newPlayers);
        nextTurn();
        break;

      case SPACE_TYPES.JAIL:
      case SPACE_TYPES.FREE_PARKING:
      case SPACE_TYPES.START:
        addLog(`${player.name} 停在 ${space.name}，平安無事。`);
        nextTurn();
        break;

      default:
        nextTurn();
    }
  };

  const buyProperty = (spaceId, playerId) => {
    const space = board.find(s => s.id === spaceId);
    const player = players.find(p => p.id === playerId);

    updateMoney(playerId, -space.price);
    
    const newBoard = [...board];
    newBoard[spaceId].ownerId = playerId;
    setBoard(newBoard);
    
    addLog(`${player.name} 買下了「${space.name}」！`);
    setModal({ show: false });
    nextTurn();
  };

  const payRent = (space, player, currentPlayersList) => {
    const owner = currentPlayersList.find(p => p.id === space.ownerId);
    if(owner.inJail) {
        addLog(`「${space.name}」的地主 ${owner.name} 正在坐牢，免付過路費！`);
        nextTurn();
        return;
    }

    addLog(`${player.name} 停在「${space.name}」，支付過路費 $${space.rent} 給 ${owner.name}`);
    
    const newPlayers = [...currentPlayersList];
    const playerToUpdate = newPlayers.find(p => p.id === player.id);
    const ownerToUpdate = newPlayers.find(p => p.id === owner.id);
    
    playerToUpdate.money -= space.rent;
    ownerToUpdate.money += space.rent;
    
    setPlayers(newPlayers);
    nextTurn();
  };

  const triggerEvent = (player, currentPlayersList) => {
    const event = EVENTS[Math.floor(Math.random() * EVENTS.length)];
    setModal({
      show: true,
      title: '機會 / 命運',
      message: `${event.text}\n\n金額: ${event.amount > 0 ? '+' : ''}$${event.amount}`,
      actions: [
        { 
          label: '確認', 
          onClick: () => {
            addLog(`${player.name} 抽中事件：${event.text}`);
            updateMoney(player.id, event.amount, currentPlayersList);
            setModal({ show: false });
            nextTurn();
          },
          primary: true
        }
      ]
    });
  };

  const updateMoney = (playerId, amount, currentPlayersList = players) => {
    const newPlayers = [...currentPlayersList];
    const player = newPlayers.find(p => p.id === playerId);
    player.money += amount;
    setPlayers(newPlayers);
  };

  const nextTurn = () => {
    setCurrentPlayerIndex((prev) => (prev + 1) % players.length);
    setDiceResult(null);
  };

  // --- 新增：暫停與重新開始邏輯 ---
  const togglePause = () => {
    setIsPaused(!isPaused);
    addLog(!isPaused ? '⏸️ 遊戲暫停' : '▶️ 遊戲繼續');
  };

  const restartGame = () => {
    setModal({
      show: true,
      title: '重新開始',
      message: '確定要結束目前遊戲並回到設定畫面嗎？',
      actions: [
        { 
          label: '確定', 
          onClick: () => {
            setGameState('setup');
            setModal({ show: false });
            setIsPaused(false);
            setLogs([]);
            setDiceResult(null);
          }, 
          primary: true 
        },
        { label: '取消', onClick: () => setModal({ show: false }) }
      ]
    });
  };

  const globalStyleCode = `
    .custom-scrollbar::-webkit-scrollbar { width: 8px; }
    .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
    .custom-scrollbar::-webkit-scrollbar-thumb { background: #475569; border: 2px solid #000; }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #64748b; }
    
    @import url('https://fonts.googleapis.com/css2?family=DotGothic16&display=swap');
    
    .bg-pixel {
      background-color: #87CEEB;
      background-image: 
        linear-gradient(transparent 50%, rgba(255,255,255,0.4) 50%),
        linear-gradient(90deg, transparent 50%, rgba(255,255,255,0.4) 50%);
      background-size: 40px 40px;
    }

    .pixel-box {
      border: 4px solid #000;
      box-shadow: 6px 6px 0px #000;
      border-radius: 0 !important;
      font-family: 'DotGothic16', 'Courier New', Courier, monospace, 'Microsoft JhengHei', sans-serif;
    }

    .pixel-btn {
      border: 4px solid #000;
      box-shadow: 4px 4px 0px #000;
      border-radius: 0 !important;
      font-family: 'DotGothic16', 'Courier New', Courier, monospace, 'Microsoft JhengHei', sans-serif;
    }

    .pixel-btn:active:not(:disabled) {
      transform: translate(4px, 4px);
      box-shadow: 0px 0px 0px #000;
    }

    .pixel-border {
      border: 2px solid #000;
      border-radius: 0 !important;
    }

    .font-sans, input, button {
      font-family: 'DotGothic16', 'Courier New', Courier, monospace, 'Microsoft JhengHei', sans-serif;
    }
  `;

  // --- 元件：設定畫面 ---
  if (gameState === 'setup') {
    return (
      <div className="min-h-screen bg-pixel flex items-center justify-center p-4 font-sans">
        <style dangerouslySetInnerHTML={{__html: globalStyleCode}} />
        <div className="bg-white pixel-box max-w-md w-full p-8">
          <h1 className="text-3xl font-black text-center mb-6 text-slate-900 flex items-center justify-center gap-3">
            <Dices size={32} className="text-blue-600" />
            Tableau大富翁
          </h1>
          <p className="text-slate-600 text-center mb-8 font-bold">選擇玩家並輸入名稱</p>
          
          <div className="space-y-4 mb-8">
            {setupData.map((player, idx) => (
              <div key={idx} className={`flex items-center gap-2 p-3 pixel-box transition-all ${player.active ? 'bg-blue-50' : 'bg-slate-50 opacity-70'}`}>
                <input 
                  type="checkbox" 
                  checked={player.active}
                  onChange={(e) => {
                    const newData = [...setupData];
                    newData[idx].active = e.target.checked;
                    setSetupData(newData);
                  }}
                  className="w-5 h-5 accent-blue-600 pixel-border cursor-pointer"
                />
                <div className={`w-8 h-8 flex items-center justify-center text-white pixel-border ${PLAYER_COLORS[idx]} opacity-${player.active ? '100' : '40'}`}>
                  <User size={18} />
                </div>
                <input
                  type="text"
                  value={player.name}
                  onChange={(e) => {
                    const newData = [...setupData];
                    newData[idx].name = e.target.value;
                    setSetupData(newData);
                  }}
                  disabled={!player.active}
                  placeholder={`玩家 ${idx + 1}`}
                  className="flex-1 bg-transparent border-none outline-none font-bold text-slate-800 disabled:text-slate-400 placeholder-slate-400 min-w-0"
                  maxLength={10}
                />
                <button
                  onClick={() => generateRandomName(idx)}
                  disabled={!player.active}
                  className="p-2 bg-yellow-400 hover:bg-yellow-500 text-black pixel-btn disabled:opacity-50 flex-shrink-0 text-lg flex items-center justify-center"
                  title="隨機好笑名字"
                >
                  🎲
                </button>
              </div>
            ))}
          </div>

          <button 
            onClick={startGame}
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-black text-xl transition-colors pixel-btn"
          >
            START GAME
          </button>
        </div>

        {/* Modal for setup errors */}
        {modal.show && (
            <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
              <div className="bg-white pixel-box p-6 max-w-sm w-full">
                <h3 className="text-xl font-black mb-2 flex items-center gap-2 text-black"><AlertCircle className="text-red-600"/>{modal.title}</h3>
                <p className="text-slate-700 mb-6 whitespace-pre-line font-bold">{modal.message}</p>
                <div className="flex justify-end gap-3">
                  {modal.actions.map((action, idx) => (
                    <button key={idx} onClick={action.onClick} className="px-4 py-2 bg-blue-600 text-white font-black hover:bg-blue-700 pixel-btn">{action.label}</button>
                  ))}
                </div>
              </div>
            </div>
        )}
      </div>
    );
  }

  // --- 元件：遊戲畫面 ---
  const currentPlayer = players[currentPlayerIndex];

  return (
    <div className="min-h-screen bg-pixel p-2 sm:p-4 md:p-8 flex flex-col xl:flex-row gap-6 font-sans">
      <style dangerouslySetInnerHTML={{__html: globalStyleCode}} />
      
      {/* 左側/上方：玩家狀態儀表板 */}
      <div className="xl:w-80 flex flex-col gap-4">
        {/* 遊戲控制列 (暫停/重新開始) */}
        <div className="flex gap-3">
          <button 
            onClick={togglePause}
            className={`flex-1 flex items-center justify-center gap-2 py-3 font-black transition-all pixel-btn ${isPaused ? 'bg-yellow-400 hover:bg-yellow-500 text-black' : 'bg-slate-200 hover:bg-slate-300 text-black'}`}
          >
            {isPaused ? <Play size={20} /> : <Pause size={20} />}
            {isPaused ? '繼續遊戲' : '暫停遊戲'}
          </button>
          <button 
            onClick={restartGame}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-red-500 hover:bg-red-600 text-white font-black transition-all pixel-btn"
          >
            <RotateCcw size={20} />
            重新開始
          </button>
        </div>

        <div className="bg-slate-800 pixel-box p-6 text-white">
          <h2 className="text-white text-xl font-black mb-4 flex items-center gap-2">
            <Users size={24} className="text-blue-400" />
            玩家狀態
          </h2>
          <div className="space-y-3">
            {players.map((p, idx) => (
              <div key={p.id} className={`p-4 pixel-box transition-all ${currentPlayerIndex === idx ? `bg-slate-700 border-white shadow-[4px_4px_0_white]` : 'bg-slate-900 border-slate-600 opacity-80 shadow-[4px_4px_0_#000]'}`}>
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-white flex items-center gap-2">
                    <span className={`inline-block w-4 h-4 pixel-border ${p.tokenColor}`}></span>
                    {p.name}
                  </span>
                  {currentPlayerIndex === idx && <span className="text-xs bg-black/50 px-2 py-1 text-white animate-pulse pixel-border">回合中</span>}
                </div>
                <div className="text-white/90 font-mono flex items-center gap-2 mt-2">
                   <Wallet size={16}/> 
                   <span className={p.money < 0 ? 'text-red-400 font-bold' : 'text-green-300 font-bold'}>${p.money}</span>
                </div>
                {p.inJail && <div className="text-red-300 text-xs mt-2 font-bold">🚧 坐牢中 (回合: {p.jailTurns})</div>}
              </div>
            ))}
          </div>
        </div>

        {/* 遊戲紀錄 */}
        <div className="bg-slate-800 pixel-box p-6 flex-1 overflow-hidden flex flex-col text-white">
          <h2 className="text-white text-xl font-black mb-4">📜 遊戲紀錄</h2>
          <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar font-bold">
            {logs.map((log, idx) => (
              <div key={idx} className="text-sm text-slate-300 border-b-2 border-slate-600 pb-2 last:border-0">
                {log}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 右側/主體：棋盤區 */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="relative bg-[#a8e6cf] p-4 md:p-6 lg:p-8 pixel-box border-[6px] overflow-hidden shadow-[12px_12px_0_rgba(0,0,0,0.4)]">
          
          {/* 棋盤網格 */}
          <div 
            className="grid gap-[2px] md:gap-[4px] bg-black border-4 border-black" 
            style={{ 
              gridTemplateColumns: 'repeat(7, minmax(40px, 1fr))', 
              gridTemplateRows: 'repeat(7, minmax(40px, 1fr))',
              width: 'min(90vw, 800px)',
              height: 'min(90vw, 800px)',
            }}
          >
            
            {/* 中間空地 (控制面板) */}
            <div 
              className="bg-[#dcedc1] flex flex-col items-center justify-center p-6 relative"
              style={{ gridArea: '2 / 2 / 7 / 7' }}
            >
              <h1 className="text-4xl md:text-6xl font-black text-black/10 mb-8 absolute top-[15%]" style={{ WebkitTextStroke: '2px rgba(0,0,0,0.15)'}}>MONOPOLY</h1>
              
              <div className="z-10 flex flex-col items-center bg-white/95 p-6 md:p-8 pixel-box border-[4px]">
                 <div className="text-lg text-slate-800 mb-2 font-black">現在輪到</div>
                 <div className={`text-2xl font-black mb-6 px-6 py-2 text-white pixel-box ${currentPlayer.color}`}>
                   {currentPlayer.name}
                 </div>
                 
                 <div className="flex items-center justify-center h-16 mb-6">
                    {diceResult ? (
                      <div className="text-5xl animate-bounce">🎲 {diceResult}</div>
                    ) : (
                      <div className="text-slate-600 flex flex-col items-center font-black">
                        <Dices size={48} className="mb-2 opacity-60 text-black"/>
                        <span className="text-sm text-black">等待擲骰</span>
                      </div>
                    )}
                 </div>

                 <button 
                   onClick={rollDice}
                   disabled={modal.show || isPaused}
                   className={`px-8 py-4 transition-all text-white font-black pixel-btn disabled:opacity-50 flex items-center gap-2 text-xl ${isPaused ? 'bg-slate-500 cursor-not-allowed' : 'bg-green-500 hover:bg-green-600'}`}
                 >
                   <Dices size={24} />
                   {isPaused ? '遊戲暫停中' : '擲骰子'}
                 </button>
              </div>
            </div>

            {/* 生成格子 */}
            {board.map((space, index) => {
              const isCorner = index % 6 === 0;
              const owner = players.find(p => p.id === space.ownerId);

              return (
                <div 
                  key={space.id}
                  className={`relative flex flex-col items-center justify-between p-1 md:p-2 bg-white overflow-hidden ${isCorner ? 'bg-gray-200' : ''}`}
                  style={{ gridArea: getGridArea(index) }}
                >
                  {/* 地產顏色條 */}
                  {space.type === SPACE_TYPES.PROPERTY && (
                    <div className={`w-full h-3 md:h-5 ${space.color} border-b-2 border-black mb-1`}></div>
                  )}

                  {/* 玩家所有權標示 */}
                  {owner && (
                    <div className={`absolute top-0 left-0 w-full h-1 ${owner.color} border-b border-black`}></div>
                  )}

                  {/* 格子內容 */}
                  <div className="flex-1 flex flex-col items-center justify-center text-center w-full">
                    <span className={`text-[10px] md:text-xs font-black leading-tight ${isCorner ? 'text-sm md:text-base' : 'text-slate-900'}`}>
                      {space.name}
                    </span>
                    {space.price && (
                      <span className="text-[9px] md:text-[10px] text-slate-800 mt-1 font-bold">${space.price}</span>
                    )}
                    {space.desc && (
                       <span className="text-[9px] md:text-[10px] text-slate-800 mt-1 font-bold">{space.desc}</span>
                    )}
                  </div>

                  {/* 玩家棋子顯示區 */}
                  <div className="absolute bottom-1 w-full flex justify-center gap-1 flex-wrap px-1">
                    {players.filter(p => p.position === index).map(p => (
                      <div 
                        key={p.id} 
                        className={`w-3 h-3 md:w-4 md:h-4 pixel-border z-20 transition-all duration-300 ${p.tokenColor} ${currentPlayer.id === p.id ? 'animate-bounce scale-125 border-yellow-400 border-[2px]' : ''}`}
                        title={p.name}
                      ></div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 互動彈跳視窗 (Modal) */}
      {modal.show && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
          <div className="bg-white p-6 md:p-8 max-w-sm w-full pixel-box transform transition-all scale-100">
            <h3 className="text-2xl font-black text-black mb-4 border-b-4 border-black pb-2">{modal.title}</h3>
            <p className="text-slate-800 mb-8 whitespace-pre-line text-lg leading-relaxed font-bold">{modal.message}</p>
            <div className="flex justify-end gap-3">
              {modal.actions.map((action, idx) => (
                <button 
                  key={idx} 
                  onClick={action.onClick} 
                  className={`px-5 py-2.5 font-black transition-colors pixel-btn ${action.primary ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-200 text-slate-800 hover:bg-slate-300'}`}
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}