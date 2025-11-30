import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { RouterLink } from "@angular/router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-redirect-page',
  imports: [RouterLink],
  standalone: true,
  templateUrl: './redirect-page.html',
  styleUrl: './redirect-page.css',
})
export class RedirectPage implements AfterViewInit {

  @ViewChild('bgMusic') bgMusicRef!: ElementRef<HTMLAudioElement>;
  @ViewChild('speakerCursor') speakerCursorRef!: ElementRef<HTMLElement>;

  private isMusicPlaying = true;
  private bgMusic!: HTMLAudioElement;
  private speakerCursor!: HTMLElement;

  ngAfterViewInit(): void {
    this.initializeElements();
    this.setupVideoAutoplay();
    this.setupScrollArrow();
    this.setupGSAPAnimations();
    this.setupCursorTracking();
  }

  private initializeElements(): void {
    this.bgMusic = this.bgMusicRef?.nativeElement;
    this.speakerCursor = this.speakerCursorRef?.nativeElement;

    if (this.bgMusic) {
      this.bgMusic.volume = 0.5;
    }
  }

  private setupVideoAutoplay(): void {
    const video = document.querySelector('.video-bg') as HTMLVideoElement | null;
    if (!video) return;

    video.muted = true;

    video.play().catch(() => {
      setTimeout(() => video.play(), 500);
    });
  }

  private setupScrollArrow(): void {
    const scrollArrow = document.getElementById('scrollArrow');
    const scrollText = document.getElementById('scrollText');

    ScrollTrigger.create({
      trigger: ".hero-container",
      start: "bottom 95%",
      end: "bottom top",
      onEnter: () => {
        scrollArrow?.classList.add('inverted');
        if (scrollText) scrollText.textContent = 'scroll up to go back';
      },
      onLeaveBack: () => {
        scrollArrow?.classList.remove('inverted');
        if (scrollText) scrollText.textContent = 'scroll down to start the experience';
      }
    });
  }

  private setupGSAPAnimations(): void {
    const commonScroll = {
      trigger: ".hero-container",
      start: "bottom 95%",
      end: "bottom top",
      toggleActions: "play reverse play reverse",
      scrub: false
    };

    gsap.timeline({ scrollTrigger: commonScroll })
      .to(".left-logo-container", { x: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, 0)
      .to(".left-cta-button", { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, 0);

    gsap.timeline({ scrollTrigger: commonScroll })
      .to(".right-logo-container", { x: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, 0)
      .to(".right-cta-button", { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" }, 0);
  }

 private setupCursorTracking(): void {
  if (!this.speakerCursor) return;

  document.body.style.cursor = 'none';

  this.mouseMoveHandler = (e: MouseEvent) => this.updateCursorPosition(e);
  this.clickHandler = (e: MouseEvent) => this.toggleMusic(e);

  document.addEventListener('mousemove', this.mouseMoveHandler);
  document.addEventListener('click', this.clickHandler);
}


  private updateCursorPosition(e: MouseEvent): void {
    if (!this.speakerCursor) return;

    this.speakerCursor.style.left = `${e.clientX}px`;
    this.speakerCursor.style.top = `${e.clientY}px`;
  }

  private toggleMusic(event: MouseEvent): void {
    if (!this.bgMusic || !this.speakerCursor) return;

    const target = event.target as HTMLElement;

    if (target.closest('a') || target.closest('button')) return;

    if (this.isMusicPlaying) {
      this.bgMusic.pause();
      this.speakerCursor.classList.add('muted');
    } else {
      this.bgMusic.play().catch(() => {});
      this.speakerCursor.classList.remove('muted');
    }

    this.isMusicPlaying = !this.isMusicPlaying;
  }

  public setMusicState(playing: boolean): void {
    if (!this.bgMusic) return;

    this.isMusicPlaying = playing;

    if (playing) {
      this.bgMusic.play().catch(() => {});
      this.speakerCursor?.classList.remove('muted');
    } else {
      this.bgMusic.pause();
      this.speakerCursor?.classList.add('muted');
    }
  }

  public getMusicState(): boolean {
    return this.isMusicPlaying;
  }

  private mouseMoveHandler!: (e: MouseEvent) => void;
private clickHandler!: (e: MouseEvent) => void;

ngOnDestroy(): void {
  document.body.style.cursor = '';

  if (this.mouseMoveHandler) {
    document.removeEventListener('mousemove', this.mouseMoveHandler);
  }
  if (this.clickHandler) {
    document.removeEventListener('click', this.clickHandler);
  }
}
}

