/** 
TimerManagerの役割は
start()	タイマーを開始する
pause()	タイマーを一時停止する
resume()	一時停止したタイマーを再開する
cancel()	タイマーをキャンセルする
selectHistory(id)	履歴から時間を選択する
canChangeMode()	モードを切り替えられるか確認する
*/

import type { PickerState } from "../states/PickerState";
import type { TimerState } from "../states/TimerState";
import { secondsToTime, timeToSeconds } from "../utils/time";

export class TimerManager {
    /** タイマーの状態（残り時間や動作状況など、タイマーに関する情報を管理する。） */
    private timerState: TimerState;

    /** 時間選択ピッカーの状態（ピッカーで現在選択されている時・分・秒を取得するために使用する。） */
    private pickerState: PickerState;

    /** 
     * タイマーの繰り返し処理を管理するID
     * setInterval() で開始した処理のIDを保持する。
     * タイマーを停止するときに clearInterval() で使用する。
     *
     * まだタイマーが開始されていない場合は null を保持する。
     */
    private timerInterval: number | null = null;

    /**
     * TimerManager のインスタンスを作成する。
     *
     * 外部からタイマーの状態とピッカーの状態を受け取り、
     * このクラスで管理できるようにする。
     * @param timerState タイマーの状態
     * @param pickerState 時間選択ピッカーの状態
     */
    constructor(timerState: TimerState, pickerState: PickerState) {
        this.timerState = timerState;
        this.pickerState = pickerState;
    }

    /**
     * ピッカーで選択されている時間を使ってタイマーを開始する。
     *
     * まず、選択されている時・分・秒を合計秒数に変換する。
     * 設定時間が0秒以下の場合は、タイマーを開始せずに処理を終了する。
     */
    start(): void {
        const totalSeconds = timeToSeconds(this.pickerState.hour, this.pickerState.minute, this.pickerState.second);

        // 設定時間が0秒ならタイマーを開始しない
        if(totalSeconds <= 0) {
            return;
        }

        // すでに繰り返し処理が動いていたら停止する
        if (this.timerInterval !== null) {
            window.clearInterval(this.timerInterval);
            this.timerInterval = null;
        }

        // ピッカーで選択した時間をタイマーの状態に反映する
        this.timerState.hours = this.pickerState.hour;
        this.timerState.minutes = this.pickerState.minute;
        this.timerState.seconds = this.pickerState.second;

        // タイマーを動作中にする
        this.timerState.running = true;

        // 一時停止状態を解除する
        this.timerState.paused = false;
    
        // 1秒ごとに残り時間を更新する
        this.timerInterval = window.setInterval(() => {
            // 一時停止中は何もしない
            if (this.timerState.paused) {
                return;
            }

            // 現在の残り時間を秒数に変換する
            const currentSeconds = timeToSeconds(this.timerState.hours, this.timerState.minutes, this.timerState.seconds);

            // 残り1秒以下なら0秒にして停止する
            if (currentSeconds <= 1) {
                this.timerState.hours = 0;
                this.timerState.minutes = 0;
                this.timerState.seconds = 0;

                if (this.timerInterval !== null) {
                window.clearInterval(this.timerInterval);
                this.timerInterval = null;
                }

                this.timerState.running = false;
                
                return;
            }

            // 残り時間を1秒減らす
            const next = secondsToTime(currentSeconds - 1);

            this.timerState.hours = next.hours;
            this.timerState.minutes = next.minutes;
            this.timerState.seconds = next.seconds;
        }, 1000);
    }
}