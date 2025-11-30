import { Component, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { Main } from "../main/main";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.html',
  styleUrls: ['./hero.css'],
  imports: [Main]
})
export class Hero implements AfterViewInit {
  @ViewChild('videoContainer', { static: true }) videoContainer!: ElementRef;
  @ViewChild('heroSection', { static: true }) heroSection!: ElementRef;
  @ViewChild('lookText', { static: true }) lookText!: ElementRef;
  @ViewChild('beyondText', { static: true }) beyondText!: ElementRef;
  @ViewChild('trueText', { static: true }) trueText!: ElementRef;
  @ViewChild('gallery', { static: true }) gallery!: ElementRef;
  @ViewChild('vision', { static: true }) vision!: ElementRef;

  ngAfterViewInit() {
    const videoWrapper = this.videoContainer.nativeElement;
    const video: HTMLVideoElement = videoWrapper.querySelector('video');
    const hero = this.heroSection.nativeElement;
    const look = this.lookText.nativeElement;
    const beyond = this.beyondText.nativeElement;
    const truePerf = this.trueText.nativeElement;

    video.muted = true;
    video.play().catch(() => {
      video.muted = true;
      video.play();
    });

    ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 9,
      effects: true,
    });

    // Initial page load animations
    this.initialAnimations();
    
    // Main Hero Animation Timeline
    const mainTl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top 99%',
        end: '+=800',
        markers:true,
        pin: true,
      },
    });

    // Stage 1: Fade initial center text
    mainTl.to('.center-overlay', {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in'
    })
    
    // Stage 2: Scale and position video to top-right
    .to(videoWrapper, {
      scaleX: 0.52,
      scaleY:0.32,
      x: '23.8vw',
      y: '-3vh',
      borderRadius: '0px',
      duration: 1,
      ease: 'power2.inOut'
    }, '-=0.1')

    // Stage 3: Fade in "LOOK" text
    .fromTo(look, 
      { opacity: 0, x: -100 },
      { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' },
      '-=0.5'
    )

    // Stage 4: Fade in "BEYOND LIMITS." text
    .fromTo(beyond,
      { opacity: 0, x: -100 },
      { opacity: 1, x: 0, duration: 0.5, ease: 'power3.out' },
      '-=0.3'
    )

    // Stage 6: Fade in "TRUE PERFECTION" text
    .fromTo(truePerf,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out' },
      '-=0.2'
    );

    // Horizontal Scroll Gallery with enhanced animations
    this.setupGalleryAnimations();
    
    // Vision section with cascade animations
    this.setupVisionAnimations();
    
    // Enhanced navigation animations
    this.setupNavigationAnimations();
    
    // Floating elements animation
    this.setupFloatingAnimations();
  }

  private initialAnimations() {
    // Animate the center overlay text on page load
    gsap.fromTo('.ethereal', 
      { 
        opacity: 0, 
        y: 50,
        rotationX: 90 
      },
      { 
        opacity: 1, 
        y: 0, 
        rotationX: 0,
        duration: 1.5,
        ease: 'power3.out',
        delay: 0.5
      }
    );

    // Animate social icons on load
    gsap.fromTo('.social-icons-left a',
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        stagger: 0.2,
        delay: 1,
        ease: 'back.out(1.7)'
      }
    );

    // Animate top navigation on load
    gsap.fromTo('.top-nav > *',
      { opacity: 0, y: -20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.8,
        ease: 'power2.out'
      }
    );
  }

  private setupGalleryAnimations() {
    const gallerySection = this.gallery.nativeElement;
    const galleryTrack = gallerySection.querySelector('.gallery-track');
    const galleryItems = gallerySection.querySelectorAll('.gallery-item');
    const galleryWidth = galleryTrack.scrollWidth - window.innerWidth;

    // Horizontal scroll animation
    gsap.to(galleryTrack, {
      x: -galleryWidth,
      ease: 'none',
      scrollTrigger: {
        trigger: gallerySection,
        start: '+=2000',
        end: () => `+=${galleryWidth}`,
        scrub: true,
        pin: true,
        markers:true,
        anticipatePin: 1,
      },
    });

    // Individual gallery item animations
    galleryItems.forEach((item: HTMLElement, index: number) => {
      const img = item.querySelector('img');
      const title = item.querySelector('.img-title');

      // Split title text into letters for animation
      if (title) {
        const text = title.textContent || '';
        title.textContent = '';
        text.split('').forEach((char: string) => {
          const span = document.createElement('span');
          span.textContent = char;
          span.style.display = 'inline-block';
          title.appendChild(span);
        });
      }



      // Letter-by-letter title animation
      if (title) {
        gsap.fromTo(title.querySelectorAll('span'),
          {
            opacity: 0,
            y: 20,
            rotationX: 90
          },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 0.6,
            stagger: 0.05,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: item,
              start: 'top 70%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      }
    });
  }

  private setupVisionAnimations() {
    const visionSection = this.vision.nativeElement;
    const textBlock = visionSection.querySelector('.vision-text-wrapper');
    const paragraphs = textBlock.querySelectorAll('p');
    const visionImages = visionSection.querySelectorAll('.vision-img');
    const imageDescriptions = visionSection.querySelectorAll('.image-description');

    // Pin the text block
    ScrollTrigger.create({
      trigger: textBlock,
      start: 'top 30%',
      endTrigger: visionSection,
      end: 'bottom bottom',
      pin: true,
      pinSpacing: true,
    });

    // Animate paragraphs with letter-by-letter effect
    paragraphs.forEach((paragraph: HTMLElement, index: number) => {
      // Split paragraph into words and then letters
      const words = paragraph.textContent?.split(' ') || [];
      paragraph.textContent = '';
      
      words.forEach((word: string) => {
        const wordSpan = document.createElement('span');
        wordSpan.style.display = 'inline-block';
        wordSpan.style.marginRight = '0.3em';
        
        word.split('').forEach((letter: string) => {
          const letterSpan = document.createElement('span');
          letterSpan.textContent = letter;
          letterSpan.style.display = 'inline-block';
          letterSpan.style.opacity = '0';
          letterSpan.style.transform = 'translateY(20px)';
          wordSpan.appendChild(letterSpan);
        });
        
        // Add space after word
        wordSpan.appendChild(document.createTextNode('\u00A0'));
        paragraph.appendChild(wordSpan);
      });

      // Animate letters
      gsap.to(paragraph.querySelectorAll('span span'), {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.03,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: paragraph,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      });
    });


    // Animate image descriptions
    imageDescriptions.forEach((desc: HTMLElement) => {
      gsap.fromTo(desc,
        {
          opacity: 0,
          y: 30
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: desc,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  }

  private setupNavigationAnimations() {
    // Animate book button on hover
    const bookBtn = document.querySelector('.book-btn');
    gsap.to(bookBtn, {
      scale: 1.05,
      duration: 0.3,
      ease: 'power2.out',
      paused: true,
      onComplete: () => {
        gsap.to(bookBtn, {
          scale: 1,
          duration: 0.3,
          ease: 'power2.in'
        });
      }
    });

    // Add hover effect to navigation items
    const navItems = document.querySelectorAll('.lang, .hamburger span');
    navItems.forEach((item: Element) => {
      item.addEventListener('mouseenter', () => {
        gsap.to(item, {
          scale: 1.1,
          duration: 0.2,
          ease: 'power2.out'
        });
      });
      
      item.addEventListener('mouseleave', () => {
        gsap.to(item, {
          scale: 1,
          duration: 0.2,
          ease: 'power2.in'
        });
      });
    });
  }

  private setupFloatingAnimations() {
    // Floating animation for email and chat icons
    const floatingIcons = ['.email-icon', '.chat-icon'];
    
    floatingIcons.forEach(selector => {
      gsap.to(selector, {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });
    });

    // Subtle floating for social icons
    gsap.to('.social-icons-left a', {
      y: -5,
      duration: 2,
      repeat: -1,
      yoyo: true,
      stagger: 0.2,
      ease: 'sine.inOut'
    });
  }
}