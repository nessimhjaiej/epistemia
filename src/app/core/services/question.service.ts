import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, shareReplay } from 'rxjs/operators';
import { Question } from '../models/game.model';

@Injectable({
  providedIn: 'root'
})
export class QuestionService {
  private questions$: Observable<Question[]> | null = null;

  constructor(private http: HttpClient) {}

  loadQuestions(): Observable<Question[]> {
    if (!this.questions$) {
      this.questions$ = this.http.get<Question[]>('assets/questions.json').pipe(
        shareReplay(1),
        catchError(() => {
          console.warn('Failed to load questions.json, using mock data');
          return of(this.getMockQuestions());
        })
      );
    }
    return this.questions$;
  }

  getRandomQuestion(category: string): Observable<Question> {
    return new Observable(observer => {
      this.loadQuestions().subscribe(questions => {
        const filtered = questions.filter(q => q.category === category);
        if (filtered.length > 0) {
          const random = filtered[Math.floor(Math.random() * filtered.length)];
          observer.next(random);
        }
        observer.complete();
      });
    });
  }

  private getMockQuestions(): Question[] {
    return [
      {
        id: '1',
        category: 'easy',
        text: 'What is the foundation of knowledge according to empiricism?',
        choices: ['Experience', 'Reason', 'Authority'],
        correctAnswer: 0
      },
      {
        id: '2',
        category: 'easy',
        text: 'Who is considered the father of rationalism?',
        choices: ['Descartes', 'Hume', 'Locke'],
        correctAnswer: 0
      },
      {
        id: '3',
        category: 'easy',
        text: 'What does epistemology study?',
        choices: ['The nature of knowledge', 'The nature of being', 'The nature of beauty'],
        correctAnswer: 0
      },
      {
        id: '4',
        category: 'medium',
        text: 'What is the problem of induction?',
        choices: [
          'Moving from specific to general without certainty',
          'The inability to count',
          'Too many conclusions'
        ],
        correctAnswer: 0
      },
      {
        id: '5',
        category: 'medium',
        text: 'According to Kant, what are the two sources of knowledge?',
        choices: ['Sense and understanding', 'Reason and faith', 'Experience and intuition'],
        correctAnswer: 0
      },
      {
        id: '6',
        category: 'hard',
        text: 'What is the Gettier problem in epistemology?',
        choices: [
          'Justified true belief may not be sufficient for knowledge',
          'The problem of finding true books',
          'The difficulty of understanding grammar'
        ],
        correctAnswer: 0
      },
      {
        id: '7',
        category: 'hard',
        text: 'What does logical positivism claim about metaphysical statements?',
        choices: [
          'They are meaningless',
          'They are always true',
          'They require faith'
        ],
        correctAnswer: 0
      },
      {
        id: '8',
        category: 'random',
        text: 'Who wrote "An Essay Concerning Human Understanding"?',
        choices: ['John Locke', 'David Hume', 'Bertrand Russell'],
        correctAnswer: 0
      },
      {
        id: '9',
        category: 'random',
        text: 'What is phenomenology concerned with?',
        choices: [
          'The study of conscious experience',
          'The study of phenomena in physics',
          'The study of appearances'
        ],
        correctAnswer: 0
      },
      {
        id: '10',
        category: 'risk',
        text: 'Is coherentism a complete theory of justification?',
        choices: ['Debatable', 'Yes', 'No'],
        correctAnswer: 0
      }
    ];
  }
}
