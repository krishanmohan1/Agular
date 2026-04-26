import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-task-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-component.html',
  styleUrl: './task-component.css',
})
export class TaskComponent {

  howsAngular: boolean = true;

  handleTask1() {
    this.howsAngular = !this.howsAngular;
  }

  fruits: string[] = ['Mango','Banana','Litchi','Watermelon','Guava'];

  task3: string[] = [];

  marks: number = 45;

  fontSize: number = 16;

  increaseFont() {
    this.fontSize += 2;
  }

  users = [
    {name:'Krishan', age:22, status:'active'},
    {name:'Rahul', age:25, status:'inactive'},
    {name:'Amit', age:28, status:'active'}
  ];


  // Take of ng-element
  
  audioList: string[] = [
    'https://www.w3schools.com/html/horse.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  ];

  currentIndex = 0;
  isPlaying = false;

  toggle(audio: HTMLAudioElement) {
    if (this.isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    this.isPlaying = !this.isPlaying;
  }

  next(audio: HTMLAudioElement) {
    this.currentIndex = (this.currentIndex + 1) % this.audioList.length;
    audio.load();
    audio.play();
    this.isPlaying = true;
  }

  prev(audio: HTMLAudioElement) {
    this.currentIndex =
      (this.currentIndex - 1 + this.audioList.length) % this.audioList.length;
    audio.load();
    audio.play();
    this.isPlaying = true;
  }

  count = 0;

  increment() {
    this.count++;
  }

  decrement() {
    if(this.count>0) this.count--;
  }
}