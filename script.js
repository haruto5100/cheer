document.addEventListener('DOMContentLoaded', () => {
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');

    // AIとのお笑いメッセージのバリエーション
    const motivationalResponses = [
        "おはよう！今日も頑張ってるね！",
        "こんにちは！あなたの頑張り、素晴らしいよ！",
        "こんばんは！今日も一日お疲れ様！",
        "頑張ってるあなた、最高だよ！",
        "あなたの努力、ちゃんと見てるよ！",
        "あなたの頑張り、私も見てるよ！",
        "頑張ってる姿、素敵だよ！",
        "あのさ、頑張ってるあなたが好きなんだ。",
        "あなたの頑張り、ちゃんと見てるよ！",
        "頑張ってる姿、素敵だよ！",
        "あなたの努力は、必ず実を結ぶよ！",
        "辛い時もあるけど、あなたは一人じゃないよ。",
        "頑張ってるあなたが大好き！",
        "あなたの頑張り、心から応援してるよ！",
        "一緒に頑張ろう！あなたの努力は素晴らしい！",
        "あなたの頑張り、私も見てるよ！",
        "頑張ってるあなた、素敵だよ！",
        "あなたの努力、ちゃんと伝わってるよ！",
        "頑張ってる姿、すごく素敵！",
        "辛い時は、深呼吸して。そして、また頑張りましょう！",
        "あなたは素晴らしい！その調子で、もう少し頑張ってみませんか？",
        "困難は成長のチャンスです。ファイト！",
        "諦めない心こそが、勝利への鍵です。頑張れ！",
        "私も心から応援しています。あなたの努力は必ず報われます！",
        "きっと乗り越えられますよ！頑張るあなたを信じています。",
        "よし！気合入れていきましょう！頑張れ！",
        "その気持ち、分かります。でも、もうひと踏ん張り、頑張ってみませんか？"
    ];

    // メッセージをチャット画面に追加する関数
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', sender);
        messageDiv.innerHTML = `<p>${text}</p>`;
        chatMessages.appendChild(messageDiv);

        // 最新のメッセージが見えるようにスクロール
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // ユーザーからのメッセージとAIからの返信を処理する関数
    function sendMessage() {
        const messageText = userInput.value.trim();

        if (messageText === '') {
            // メッセージが空の場合は何もしない
            return;
        }

        // ユーザーのメッセージを追加
        addMessage(messageText, 'sent');
        userInput.value = ''; // 入力欄をクリア
        userInput.style.height = 'auto'; // 高さをリセット（textareaの自動調整のため）


        // AIからのランダムな「頑張れ」メッセージを生成し、少し遅れて返信する
        setTimeout(() => {
            const randomIndex = Math.floor(Math.random() * motivationalResponses.length);
            const aiResponse = motivationalResponses[randomIndex];
            addMessage(aiResponse, 'received');
        }, 800); // 0.8秒後に返信（LINEの入力待ちを模倣）
    }

    // 送信ボタンのクリックイベント
    sendButton.addEventListener('click', sendMessage);

    // Enterキーでの送信（Shift + Enterで改行）
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault(); // デフォルトの改行動作をキャンセル
            sendMessage();
        }
    });

    // テキストエリアの高さ自動調整
    userInput.addEventListener('input', () => {
        userInput.style.height = 'auto';
        userInput.style.height = (userInput.scrollHeight) + 'px';
    });
});