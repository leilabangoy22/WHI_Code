import { Component } from '@angular/core';
import { TopStrip } from '../../components/top-strip/top-strip';
import { SiteHeader } from '../../components/site-header/site-header';
import { Hero } from '../../components/hero/hero';
import { TrustBand } from '../../components/trust-band/trust-band';
import { About } from '../../components/about/about';
import { Services } from '../../components/services/services';
import { Projects } from '../../components/projects/projects';
import { Process } from '../../components/process/process';
import { QuoteBanner } from '../../components/quote-banner/quote-banner';
import { Contact } from '../../components/contact/contact';
import { SiteFooter } from '../../components/site-footer/site-footer';
import { HOME_CONTENT } from '../../content/home.content';

@Component({
  selector: 'app-home',
  imports: [
    TopStrip,
    SiteHeader,
    Hero,
    TrustBand,
    About,
    Services,
    Projects,
    Process,
    QuoteBanner,
    Contact,
    SiteFooter,
  ],
  templateUrl: './home.html',
})
export class Home {
  protected readonly content = HOME_CONTENT;
}
