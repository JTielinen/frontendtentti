import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatCheckboxModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  books: any[] = [
    {
      id: 1,
      title: 'Disa',
      author: 'Satu Rämö',
      type: 'Kovakantinen, suomi',
      price: 29.95,
      quantity: 0,
      src: 'https://www.suomalainen.com/cdn/shop/files/9789510508565_1-disa.jpg'
    },
    {
      id: 2,
      title: 'Pitkä aukea',
      author: 'Tommi Kinnunen',
      type: 'Kovakantinen, suomi',
      price: 31.95,
      quantity: 0,
      src: 'https://www.suomalainen.com/cdn/shop/files/9789510516805_1-pitka-aukea.jpg'
    },
    {
      id: 3,
      title: 'Tatu ja Patu, syömään!',
      author: 'Aino Havukainen / Sami Toivonen',
      type: 'Kovakantinen, suomi',
      price: 14.95,
      quantity: 0,
      src: 'https://www.suomalainen.com/cdn/shop/files/9789511518624_1-tatu-ja-patu-syomaan.jpg'
    }
  ];

  yhteensa = 0;

  etunimi = '';
  sukunimi = '';
  kaupunki = '';
  osoite = '';
  postinumero = '';
  puhelin = '';
  ehdot = false;

  lisaa(b: any) {
    b.quantity++;
    this.laske();
  }

  vahenna(b: any) {
    if (b.quantity > 0) {
      b.quantity--;
      this.laske();
    }
  }

  laske() {
    this.yhteensa = 0;
    for (let i = 0; i < this.books.length; i++) {
      this.yhteensa += this.books[i].price * this.books[i].quantity;
    }
    this.yhteensa = Math.round(this.yhteensa * 100) / 100;
  }

  puhelinOk() {
    return this.puhelin.startsWith('+358') && this.puhelin.length >= 11;
  }

  laheta() {
    console.log('Tilaus tehty:', {
      kirjat: this.books,
      yhteensa: this.yhteensa,
      sukunimi: this.sukunimi,
      etunimi: this.etunimi,
      kaupunki: this.kaupunki,
      osoite: this.osoite,
      postinumero: this.postinumero,
      puhelin: this.puhelin
    });
  }
}