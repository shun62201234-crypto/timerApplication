/**
 * タイマーの状態を管理するデータ構造
 */
export interface TimerState {
    /** タイマーの設定時間（時） */
    hours: number;
    /** タイマーの設定時間（分） */
    minutes: number;
    /** タイマーの設定時間（秒） */
    seconds: number;

    /** タイマーが動作中かどうか */ 
    running: boolean;
    /** タイマーが一時停止中かどうか */
    paused: boolean;

    /** タイマーの残り時間（秒） */
    remainingTime: number;
    /** タイマーの終了予定時刻。未設定の場合は null */
    endTime: number | null;
    
    /** タイマーの履歴 */
    history: string[];
}


/*【TimerState と TimerManager の役割】

1. TimerState（interface）
タイマーが持つデータの構造・ルールを定義する。
データの設計図のようなもの。
実際のデータは AppState.ts で作成する。

・hours：時
・minutes：分
・seconds：秒
・running：動作中かどうか
・paused：一時停止中かどうか
・remainingTime：残り時間
・endTime：終了予定時刻
・history：タイマー履歴

2. TimerManager（class）
タイマーの動作や処理を管理する。
・start()：タイマーを開始する
・pause()：一時停止する
・resume()：再開する
・cancel()：キャンセルする

3. interface と class の違い
・interface：どんなデータを持つかを定義する
・class：どんな処理をするかを定義・実装する

TimerState は「どんなデータを持つか」、
TimerManager は「どんな処理をするか」を担当する。
*/